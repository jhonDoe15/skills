'use strict';

const fs = require('node:fs');
const path = require('node:path');

const file = path.resolve(process.argv[2] || path.join(__dirname, 'results', 'runs.jsonl'));
const latest = new Map();
for (const line of fs.readFileSync(file, 'utf8').split('\n').filter(Boolean)) {
  const row = JSON.parse(line);
  if (!row.run.isError) {
    latest.set(row.key, row);
  }
}
const rows = [...latest.values()];
const SETUPS = ['none', 'flat', 'hierarchy'];

function mean(values) {
  return values.length === 0 ? NaN : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function percent(value) {
  return Number.isNaN(value) ? '-' : `${(value * 100).toFixed(0)}%`;
}

function line(label, group) {
  const shown = mean(group.map((row) => row.score.rulesPassed / row.score.rulesTotal));
  const stated = mean(group.map((row) => row.score.statedPassed / row.score.statedTotal));
  const behaviour = mean(group.map((row) => (row.score.behaviour ? 1 : 0)));
  const tests = mean(group.map((row) => (row.score.testsPass ? 1 : 0)));
  const cost = mean(group.map((row) => row.run.costUsd));
  const turns = mean(group.map((row) => row.run.turns));
  const tokens = mean(group.map((row) => row.run.inputTokens + row.run.outputTokens));
  const seconds = mean(group.map((row) => row.run.durationMs / 1000));
  return `| ${label} | ${group.length} | ${percent(stated)} | ${percent(shown)} | ${percent(behaviour)} | ${percent(tests)} | $${cost.toFixed(3)} | ${turns.toFixed(1)} | ${Math.round(tokens / 1000)}k | ${seconds.toFixed(0)}s |`;
}

const header =
  '| | Runs | Rules only the docs state | Rules the code shows | Behaviour | Tests pass | Cost | Turns | Tokens | Time |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |';

const out = [`${rows.length} completed runs.`, '', '## All models', '', header];
for (const setup of SETUPS) {
  out.push(line(setup, rows.filter((row) => row.setup === setup)));
}
const cells = [...new Set(rows.map((row) => `${row.model} ${row.effort}`))];
for (const cell of cells) {
  out.push('', `## ${cell}`, '', header);
  for (const setup of SETUPS) {
    out.push(line(setup, rows.filter((row) => `${row.model} ${row.effort}` === cell && row.setup === setup)));
  }
}
out.push('', '## Each docs-only rule, all models', '', '| Rule | none | flat | hierarchy |', '| --- | --- | --- | --- |');
const ruleNames = [...new Set(rows.flatMap((row) => Object.keys(row.score.stated).map((name) => `${row.score.stated && row.task === 'refund' || row.task === 'lateFee' ? 'billing-api' : 'job-worker'}: ${name}`)))];
for (const ruleName of ruleNames) {
  const [packageName, name] = ruleName.split(': ');
  const cellsFor = SETUPS.map((setup) => {
    const group = rows.filter(
      (row) => row.setup === setup && name in row.score.stated && (packageName === 'billing-api') === (row.task === 'refund' || row.task === 'lateFee'),
    );
    return `${percent(mean(group.map((row) => (row.score.stated[name] ? 1 : 0))))} of ${group.length}`;
  });
  out.push(`| ${ruleName} | ${cellsFor.join(' | ')} |`);
}
out.push('', '## Each rule the code shows, all models', '', '| Rule | none | flat | hierarchy |', '| --- | --- | --- | --- |');
for (const name of [...new Set(rows.flatMap((row) => Object.keys(row.score.rules)))]) {
  const cellsFor = SETUPS.map((setup) => {
    const group = rows.filter((row) => row.setup === setup && name in row.score.rules);
    return `${percent(mean(group.map((row) => (row.score.rules[name] ? 1 : 0))))} of ${group.length}`;
  });
  out.push(`| ${name} | ${cellsFor.join(' | ')} |`);
}
const served = [...new Set(rows.flatMap((row) => row.run.servedModels))];
out.push('', `Models that served the runs: ${served.join(', ')}.`);
console.log(out.join('\n'));
