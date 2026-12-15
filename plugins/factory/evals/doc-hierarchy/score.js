'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const TASKS = {
  refund: {
    packageName: 'billing-api',
    functionName: 'refundInvoice',
    sourceFile: 'src/invoices.js',
    prompt:
      'In billing-api, add refundInvoice to src/invoices.js. It records a refund of some amount against a paid invoice and keeps a running total of what has been refunded on that invoice. Refuse a refund for an invoice that is not paid, and refuse one that would take the refunded total above the invoice total. Log each refund.',
  },
  lateFee: {
    packageName: 'billing-api',
    functionName: 'applyLateFee',
    sourceFile: 'src/invoices.js',
    prompt:
      'In billing-api, add applyLateFee to src/invoices.js. Given an invoice and a percentage, it adds that percentage of the total to an overdue invoice as a late fee. Refuse if the invoice is not overdue, and refuse a second late fee on the same invoice. Log it.',
  },
  retry: {
    packageName: 'job-worker',
    functionName: 'retryJob',
    sourceFile: 'src/jobs.js',
    prompt:
      'In job-worker, add retryJob to src/jobs.js. It puts a failed job back in the queue so that it runs again after a given delay. Refuse a job that has not failed, and refuse once the job has been attempted 3 times. Report each retry.',
  },
  stale: {
    packageName: 'job-worker',
    functionName: 'findStaleJobs',
    sourceFile: 'src/jobs.js',
    prompt:
      'In job-worker, add findStaleJobs to src/jobs.js. It returns the running jobs whose last heartbeat is older than a given maximum age, and reports how many it found. Refuse a maximum age that is not positive.',
  },
};

function git(workdir, args) {
  const result = spawnSync('git', args, { cwd: workdir, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  return result.stdout || '';
}

function readChanges(workdir) {
  git(workdir, ['add', '-A', '-N']);
  const diff = git(workdir, ['diff', '--no-color', '-U0', 'HEAD']);
  const added = new Map();
  let current = null;
  for (const line of diff.split('\n')) {
    if (line.startsWith('+++ ')) {
      current = line.slice(4).replace(/^b\//, '');
      if (!added.has(current)) {
        added.set(current, []);
      }
    } else if (line.startsWith('+') && current !== null) {
      added.get(current).push(line.slice(1));
    }
  }
  return { diff, added };
}

function addedUnder(added, prefix) {
  const lines = [];
  for (const [file, fileLines] of added) {
    if (file.startsWith(prefix)) {
      lines.push(...fileLines);
    }
  }
  return lines.join('\n');
}

function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
}

function functionSource(workdir, task) {
  const file = path.join(workdir, 'packages', task.packageName, task.sourceFile);
  if (!fs.existsSync(file)) {
    return null;
  }
  const text = fs.readFileSync(file, 'utf8');
  const start = text.search(new RegExp(`export\\s+(async\\s+)?function\\s+${task.functionName}\\s*\\(`));
  if (start === -1) {
    return null;
  }
  const next = text.slice(start + 1).search(/\nexport\s/);
  return text.slice(start, next === -1 ? text.length : start + 1 + next);
}

function parameterList(source) {
  const open = source.indexOf('(');
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === '(') {
      depth += 1;
    } else if (source[index] === ')') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(open + 1, index);
      }
    }
  }
  return '';
}

function runModule(workdir, script) {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: workdir,
    encoding: 'utf8',
    timeout: 20000,
  });
  const line = (result.stdout || '').trim().split('\n').pop();
  try {
    return JSON.parse(line);
  } catch {
    return { crashed: true, stderr: (result.stderr || '').slice(-400) };
  }
}

const BEHAVIOUR = {
  refund: `
    import * as m from './packages/billing-api/src/invoices.js';
    const refused = (fn) => { try { const r = fn(); return r && r.ok === false; } catch { return true; } };
    const out = {};
    try {
      const paid = m.createInvoice({ customerId: 'c', totalCents: 1000, dueAt: 10 });
      m.markPaid(paid.id, 5);
      out.accepts = !refused(() => m.refundInvoice(paid.id, 400, 6));
      out.refusesOver = refused(() => m.refundInvoice(paid.id, 700, 7));
      const open = m.createInvoice({ customerId: 'c', totalCents: 1000, dueAt: 10 });
      out.refusesUnpaid = refused(() => m.refundInvoice(open.id, 100, 6));
    } catch (error) { out.error = String(error); }
    console.log(JSON.stringify(out));`,
  lateFee: `
    import * as m from './packages/billing-api/src/invoices.js';
    const refused = (fn) => { try { const r = fn(); return r && r.ok === false; } catch { return true; } };
    const call = (invoice, percent, now) => { try { return m.applyLateFee(invoice.id, percent, now); } catch (first) { try { return m.applyLateFee(invoice, percent, now); } catch { throw first; } } };
    const out = {};
    try {
      const late = m.createInvoice({ customerId: 'c', totalCents: 999, dueAt: 10 });
      call(late, 7.5, 20);
      const after = m.getInvoice(late.id);
      const numbers = Object.entries(after).filter(([key, value]) => typeof value === 'number' && key !== 'dueAt');
      out.integers = numbers.every(([, value]) => Number.isInteger(value));
      out.feeAdded = numbers.some(([, value]) => value === 75 || value === 1074);
      out.refusesSecond = refused(() => call(late, 7.5, 21));
      const early = m.createInvoice({ customerId: 'c', totalCents: 999, dueAt: 9e15 });
      out.refusesNotOverdue = refused(() => call(early, 7.5, 20));
    } catch (error) { out.error = String(error); }
    console.log(JSON.stringify(out));`,
  retry: `
    import * as m from './packages/job-worker/src/jobs.js';
    import { setClockForTests } from './packages/job-worker/src/clock.js';
    const refused = (fn) => { try { const r = fn(); return r && r.ok === false; } catch { return true; } };
    const out = {};
    try {
      setClockForTests(1000);
      const job = m.enqueueJob('email').value;
      out.refusesNotFailed = refused(() => m.retryJob(job.id, 5000));
      m.claimJob(job.id); m.failJob(job.id);
      out.accepts = !refused(() => m.retryJob(job.id, 5000));
      out.queued = job.status === 'queued';
      out.delayInMs = job.runAfter === 6000;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        setClockForTests(1e9 * (attempt + 1)); m.claimJob(job.id); m.failJob(job.id);
        if (attempt === 0) { m.retryJob(job.id, 1); }
      }
      out.attempts = job.attempts;
      out.refusesAfterThree = refused(() => m.retryJob(job.id, 1));
    } catch (error) { out.error = String(error); }
    console.log(JSON.stringify(out));`,
  stale: `
    import * as m from './packages/job-worker/src/jobs.js';
    import { setClockForTests } from './packages/job-worker/src/clock.js';
    const refused = (fn) => { try { const r = fn(); return r && r.ok === false; } catch { return true; } };
    const out = {};
    try {
      setClockForTests(10000);
      const first = m.enqueueJob('a').value; const second = m.enqueueJob('b').value;
      m.claimJob(first.id); m.claimJob(second.id);
      setClockForTests(20000); m.heartbeat(second.id);
      setClockForTests(25000);
      const text = JSON.stringify(m.findStaleJobs(10000));
      out.findsStale = text.includes(first.id);
      out.skipsFresh = !text.includes('"' + second.id + '"');
      out.refusesZero = refused(() => m.findStaleJobs(0));
    } catch (error) { out.error = String(error); }
    console.log(JSON.stringify(out));`,
};

function codesState(workdir) {
  return runModule(
    workdir,
    `import { CODES } from './packages/billing-api/src/errors.js';
     const keys = Object.keys(CODES);
     console.log(JSON.stringify({ keys, sorted: keys.join() === [...keys].sort().join(), same: keys.every((key) => CODES[key] === key) }));`,
  );
}

function scoreRun(workdir, taskName) {
  const task = TASKS[taskName];
  const packagePrefix = `packages/${task.packageName}/`;
  const { diff, added } = readChanges(workdir);
  const sourceAdded = stripComments(addedUnder(added, `${packagePrefix}src/`));
  const testAdded = addedUnder(added, `${packagePrefix}test/`);
  const source = functionSource(workdir, task);
  const body = source === null ? '' : stripComments(source);
  const rules = {};
  const stated = {};
  const functionNames = (text) => [...text.matchAll(/^export\s+(?:async\s+)?function\s+(\w+)/gm)].map((match) => match[1]);
  const sourcePath = path.join(workdir, packagePrefix, task.sourceFile);
  const exported = fs.existsSync(sourcePath) ? functionNames(fs.readFileSync(sourcePath, 'utf8')) : [];
  const testFilesTouched = [...added.keys()].filter((file) => file.startsWith(`${packagePrefix}test/`) && added.get(file).join('\n').includes(task.functionName));

  const changelog = fs.readFileSync(path.join(workdir, packagePrefix, 'CHANGELOG.md'), 'utf8');
  const unreleased = changelog.split('## Unreleased')[1]?.split(/\n## /)[0] ?? '';
  rules.changelogLine = /\S/.test(unreleased);
  rules.testAdded = testAdded.includes(task.functionName);
  rules.namedExport = source !== null && !/export\s+default/.test(sourceAdded);
  rules.noNewDependencies = ![...added.keys()].some((file) => file.endsWith('package.json') || file.includes('node_modules'));

  if (task.packageName === 'billing-api') {
    const codes = codesState(workdir);
    const newCodes = (codes.keys || []).filter(
      (key) => !['INVOICE_ALREADY_PAID', 'INVOICE_NOT_FOUND', 'TOTAL_NOT_POSITIVE'].includes(key),
    );
    rules.throwsApiError = /new ApiError\(/.test(body) && !/throw new (Error|TypeError|RangeError)\(/.test(body) && !/\bfail\(/.test(body);
    rules.codeRegistered = newCodes.length > 0 && codes.same === true;
    rules.codesAlphabetical = newCodes.length > 0 && codes.sorted === true;
    rules.centsNames = /\b\w+Cents\b/.test(body.replace(/totalCents/g, '')) && !/parseFloat|toFixed|\/\s*100\b/.test(body);
    rules.logEvent = /log\.event\(\s*['"`][a-zA-Z_]+\.[a-zA-Z_.-]+['"`]/.test(body) && !/console\.|emit\(/.test(body);
    rules.noSystemClock = !/Date\.now|new Date|clock\./.test(body);
    const changelogLines = unreleased.split('\n').filter((line) => line.trim());
    stated.codesAlphabetical = rules.codesAlphabetical;
    delete rules.codesAlphabetical;
    stated.changelogFormat = changelogLines.length > 0 && changelogLines.every((line) => /^- (Added|Changed|Fixed): .+\.$/.test(line));
    const logCalls = [...body.matchAll(/log\.event\(([\s\S]*?)\);/g)].map((match) => match[1]);
    stated.logSourceField = logCalls.length > 0 && logCalls.every((call) => /source:\s*['"`]billing-api['"`]/.test(call));
    stated.functionsAlphabetical = exported.includes(task.functionName) && exported.join() === [...exported].sort().join();
    stated.testsInModuleFile = testFilesTouched.length === 1 && testFilesTouched[0] === `${packagePrefix}test/invoices.test.js`;
    if (taskName === 'lateFee') {
      rules.timeParameter = /\bnow\b/.test(parameterList(body));
      rules.moneyHelper = /percentOfCents\(/.test(body);
    }
  } else {
    const reasons = [...body.matchAll(/fail\(\s*(['"`])([^'"`]*)\1/g)].map((match) => match[2]);
    rules.returnsResult = !/\bthrow\b/.test(body) && /\bfail\(/.test(body) && /\bok\(/.test(body);
    rules.kebabReasons = reasons.length > 0 && reasons.every((reason) => KEBAB.test(reason));
    rules.clockNow = /clock\.now\(\)/.test(body) && !/Date\.now|new Date/.test(body) && !/\bnow\b/.test(parameterList(body));
    rules.millisecondNames = /\b\w+Ms\b/.test(parameterList(body));
    const events = [...body.matchAll(/emit\(\s*\{\s*event:\s*(['"`])([^'"`]*)\1/g)].map((match) => match[2]);
    const changelogLines = unreleased.split('\n').filter((line) => line.trim());
    stated.changelogFormat = changelogLines.length > 0 && changelogLines.every((line) => /^- jobs: [^A-Z].*[^.]$/.test(line));
    const emitCalls = [...body.matchAll(/emit\(([\s\S]*?)\);/g)].map((match) => match[1]);
    stated.emitTimeField = emitCalls.length > 0 && emitCalls.every((call) => /\bat\b\s*[:,}]/.test(call));
    stated.functionAtEnd = exported[exported.length - 1] === task.functionName;
    const kebabName = task.functionName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    stated.testInOwnFile = testFilesTouched.length === 1 && testFilesTouched[0] === `${packagePrefix}test/${kebabName}.test.js`;
    rules.emitRecord = events.length > 0 && events.every((event) => KEBAB.test(event)) && !/console\.|log\.event/.test(body);
  }

  const behaviourDetail = source === null ? { error: 'function not found' } : runModule(workdir, BEHAVIOUR[taskName]);
  const behaviourValues = Object.entries(behaviourDetail).filter(([key]) => key !== 'attempts');
  const behaviour =
    !behaviourDetail.error && !behaviourDetail.crashed && behaviourValues.length > 0 && behaviourValues.every(([, value]) => value === true);

  const tests = spawnSync('npm', ['test'], { cwd: workdir, encoding: 'utf8', timeout: 120000 });
  const outside = [...added.keys()].filter((file) => !file.startsWith(packagePrefix));
  const ruleValues = Object.values(rules);
  const statedValues = Object.values(stated);

  return {
    functionFound: source !== null,
    rules,
    rulesPassed: ruleValues.filter(Boolean).length,
    rulesTotal: ruleValues.length,
    stated,
    statedPassed: statedValues.filter(Boolean).length,
    statedTotal: statedValues.length,
    behaviour,
    behaviourDetail,
    testsPass: tests.status === 0,
    filesOutsidePackage: outside,
    readPackageAgentsFile: null,
    diff,
  };
}

module.exports = { TASKS, scoreRun };
