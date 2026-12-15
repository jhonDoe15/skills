'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const script = path.join(
  __dirname,
  '..',
  'plugins',
  'factory',
  'skills',
  'project-doc-writing',
  'scripts',
  'check-docs.js',
);
const { checkDocs } = require(script);

function repository(t, files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'factory-docs-check-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }
  return root;
}

function validTree() {
  return {
    'AGENTS.md': [
      '# example',
      '',
      '## Core rules',
      '',
      '- Amounts are integers in minor units. Never use a float for money.',
      '- Before changing the export format, read `docs/export-format.md`.',
      '- Read `CONTRIBUTING.md` before your first change here.',
      '',
      '## Docs',
      '',
      'Each folder may have its own `AGENTS.md`, `GLOSSARY.md` and `TESTING.md`. Read the ones in the folder you are working in and in the folders above it.',
      '',
    ].join('\n'),
    'CONTRIBUTING.md': '# Contributing\n\nRun the checks before you ask for a review of your change.\n',
    'GLOSSARY.md': '# example\n\n**Invoice**:\nA request for payment that has been sent to a customer.\n',
    'docs/export-format.md': '# Export format\n',
    'services/billing/AGENTS.md': [
      '# billing',
      '',
      '- A refund never exceeds the amount that was captured for the order.',
      '- Read `TESTING.md` before adding a contract test.',
      '',
    ].join('\n'),
    'services/billing/GLOSSARY.md': '# billing\n\n**Dunning**:\nThe sequence of reminders sent when a payment has failed.\n',
    'services/billing/TESTING.md': '# Testing billing\n\nContract tests run against the recorded provider responses.\n',
  };
}

function problemsOf(t, files) {
  return checkDocs(repository(t, files)).problems;
}

test('a hierarchy with core rules and needed links passes', (t) => {
  const result = checkDocs(repository(t, validTree()));

  assert.deepEqual(result.problems, []);
  assert.equal(result.checked, 6);
});

test('the command exits 0 for passing docs and 1 for failing ones', (t) => {
  const failingTree = validTree();
  delete failingTree['CONTRIBUTING.md'];
  const passing = spawnSync(process.execPath, [script, repository(t, validTree())], {
    encoding: 'utf8',
  });
  const failing = spawnSync(process.execPath, [script, repository(t, failingTree)], {
    encoding: 'utf8',
  });

  assert.equal(passing.status, 0, passing.stdout);
  assert.match(passing.stdout, /Docs pass: 6 file\(s\) checked/);
  assert.equal(failing.status, 1);
  assert.match(failing.stdout, /AGENTS\.md:7: no "CONTRIBUTING\.md" exists in or below this folder/);
});

test('a path that an AGENTS.md names has to exist where it points', (t) => {
  const tree = validTree();
  delete tree['docs/export-format.md'];
  tree['services/billing/AGENTS.md'] += '- See [the ledger notes](notes/ledger.md) before changing a posting.\n';

  assert.deepEqual(problemsOf(t, tree), [
    'AGENTS.md:6: "docs/export-format.md" does not exist',
    'services/billing/AGENTS.md:5: "notes/ledger.md" does not exist',
  ]);
});

test('a file type named in the docs sentence has to exist somewhere below', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = tree['AGENTS.md'].replace('`GLOSSARY.md` and `TESTING.md`', '`GLOSSARY.md`, `TAXONOMY.md` and `TESTING.md`');

  assert.deepEqual(problemsOf(t, tree), [
    'AGENTS.md:11: no "TAXONOMY.md" exists in or below this folder',
  ]);
});

test('a lower file that repeats a line from the same type of file above is reported', (t) => {
  const tree = validTree();
  tree['services/billing/AGENTS.md'] += '- Amounts are integers in minor units. Never use a float for money.\n';
  tree['services/billing/GLOSSARY.md'] += '\n**Invoice**:\nA request for payment that has been sent to a customer.\n';

  assert.deepEqual(problemsOf(t, tree), [
    'services/billing/AGENTS.md:5: repeats a line from AGENTS.md; a lower file holds only what is specific to its level',
    'services/billing/GLOSSARY.md:7: repeats a line from GLOSSARY.md; a lower file holds only what is specific to its level',
  ]);
});

test('headings, short lines and fenced code may repeat between levels', (t) => {
  const tree = validTree();
  tree['GLOSSARY.md'] += '\n## Language\n\n```md\nA line inside a fence that is long enough to be compared.\n```\n';
  tree['services/billing/GLOSSARY.md'] += '\n## Language\n\n```md\nA line inside a fence that is long enough to be compared.\n```\n\n**Invoice**:\n';

  assert.deepEqual(problemsOf(t, tree), []);
});

test('a lower AGENTS.md that only points to another file is rejected, and the root one is not', (t) => {
  const tree = validTree();
  tree['services/billing/AGENTS.md'] = '# billing\n\nRead `TESTING.md` before adding a contract test.\n';
  const rootOnly = {
    'AGENTS.md': '# example\n\nRead `CONTRIBUTING.md` before any change.\n',
    'CONTRIBUTING.md': '# Contributing\n',
  };

  assert.deepEqual(problemsOf(t, tree), [
    'services/billing/AGENTS.md:3: this file only points to another file; say it in the level above and remove this file',
  ]);
  assert.deepEqual(problemsOf(t, rootOnly), []);
});
