'use strict';

const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const { TASKS, scoreRun } = require('./score');

const here = __dirname;
const KEPT_ENVIRONMENT =
  /^(HOME|PATH|USER|LANG|TERM|NODE_OPTIONS|NODE_PATH|[A-Za-z_]*(PROXY|proxy)[A-Za-z_]*|SSL_CERT_FILE|NODE_EXTRA_CA_CERTS|REQUESTS_CA_BUNDLE|CURL_CA_BUNDLE|GIT_SSL_CAINFO|ANTHROPIC_[A-Z_]*|SESSION_INGRESS_URL|CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST|CLAUDE_CODE_ACCOUNT_UUID|CLAUDE_CODE_ORGANIZATION_UUID|CLAUDE_CODE_USER_EMAIL)$/;

function option(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? fallback : process.argv[index + 1];
}

const models = option('models', 'sonnet,opus,fable').split(',');
const efforts = option('efforts', 'low,medium').split(',');
const setups = option('setups', 'none,flat,hierarchy').split(',');
const tasks = option('tasks', Object.keys(TASKS).join(',')).split(',');
const repeats = Number(option('repeats', '5'));
const concurrency = Number(option('concurrency', '6'));
const workRoot = option('work', '/home/claude/eval-runs');
const resultsFile = path.resolve(option('results', path.join(here, 'results', 'runs.jsonl')));
const budget = option('budget', '3');

function cleanEnvironment() {
  return Object.fromEntries(Object.entries(process.env).filter(([key]) => KEPT_ENVIRONMENT.test(key)));
}

function prepare(workdir, setup) {
  fs.rmSync(workdir, { recursive: true, force: true });
  fs.mkdirSync(workdir, { recursive: true });
  fs.cpSync(path.join(here, 'fixture'), workdir, { recursive: true });
  fs.cpSync(path.join(here, 'variants', setup), workdir, { recursive: true });
  fs.rmSync(path.join(workdir, '.gitkeep'), { force: true });
  const git = (args) => spawnSync('git', args, { cwd: workdir });
  git(['init', '-q']);
  git(['add', '-A']);
  git(['-c', 'user.email=eval@example.invalid', '-c', 'user.name=eval', 'commit', '-qm', 'base']);
}

function runAgent(workdir, cell) {
  return new Promise((resolve) => {
    const child = spawn(
      'claude',
      [
        '-p',
        TASKS[cell.task].prompt,
        '--model',
        cell.model,
        '--effort',
        cell.effort,
        '--output-format',
        'stream-json',
        '--verbose',
        '--setting-sources',
        'project',
        '--permission-mode',
        'acceptEdits',
        '--allowedTools',
        'Read',
        'Edit',
        'Write',
        'Glob',
        'Grep',
        'Bash',
        '--max-budget-usd',
        budget,
      ],
      { cwd: workdir, env: cleanEnvironment(), stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => (stdout += chunk));
    child.stderr.on('data', (chunk) => (stderr += chunk));
    const timer = setTimeout(() => child.kill('SIGKILL'), 15 * 60 * 1000);
    child.on('close', (code) => {
      clearTimeout(timer);
      const events = [];
      for (const line of stdout.split('\n')) {
        try {
          events.push(JSON.parse(line));
        } catch {
          continue;
        }
      }
      resolve({ code, events, stderr: stderr.slice(-500) });
    });
  });
}

function summarize(events) {
  const final = events.find((event) => event.type === 'result') || {};
  const filesRead = [];
  for (const event of events) {
    if (event.type !== 'assistant') {
      continue;
    }
    for (const block of event.message?.content || []) {
      if (block.type === 'tool_use' && block.name === 'Read' && block.input?.file_path) {
        filesRead.push(block.input.file_path);
      }
    }
  }
  const usage = final.usage || {};
  return {
    isError: final.is_error ?? true,
    stopReason: final.terminal_reason ?? final.subtype ?? null,
    turns: final.num_turns ?? null,
    costUsd: final.total_cost_usd ?? null,
    durationMs: final.duration_ms ?? null,
    inputTokens: (usage.input_tokens || 0) + (usage.cache_creation_input_tokens || 0) + (usage.cache_read_input_tokens || 0),
    outputTokens: usage.output_tokens ?? null,
    servedModels: Object.keys(final.modelUsage || {}),
    openedAgentsFiles: filesRead.filter((file) => file.endsWith('AGENTS.md')).length,
  };
}

async function main() {
  fs.mkdirSync(path.dirname(resultsFile), { recursive: true });
  const done = new Set();
  if (fs.existsSync(resultsFile)) {
    for (const line of fs.readFileSync(resultsFile, 'utf8').split('\n').filter(Boolean)) {
      const row = JSON.parse(line);
      if (!row.run.isError) {
        done.add(row.key);
      }
    }
  }
  const cells = [];
  for (let repeat = 1; repeat <= repeats; repeat += 1) {
    for (const model of models) {
      for (const effort of efforts) {
        for (const task of tasks) {
          for (const setup of setups) {
            const key = [model, effort, setup, task, repeat].join('/');
            if (!done.has(key)) {
              cells.push({ key, model, effort, setup, task, repeat });
            }
          }
        }
      }
    }
  }
  console.log(`${cells.length} run(s) to do, ${done.size} already done`);
  let next = 0;
  let finished = 0;
  async function worker() {
    while (next < cells.length) {
      const cell = cells[next];
      next += 1;
      const workdir = path.join(workRoot, cell.key.replaceAll('/', '_'));
      prepare(workdir, cell.setup);
      const outcome = await runAgent(workdir, cell);
      const run = summarize(outcome.events);
      const score = scoreRun(workdir, cell.task);
      fs.appendFileSync(resultsFile, `${JSON.stringify({ ...cell, run, score, at: new Date().toISOString() })}\n`);
      fs.rmSync(workdir, { recursive: true, force: true });
      finished += 1;
      console.log(
        `[${finished}/${cells.length}] ${cell.key} shown ${score.rulesPassed}/${score.rulesTotal} stated ${score.statedPassed}/${score.statedTotal} behaviour ${score.behaviour} tests ${score.testsPass} $${run.costUsd} ${run.isError ? `ERROR ${outcome.stderr}` : ''}`,
      );
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
}

main();
