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
  'check-doc-map.js',
);
const { checkDocMap } = require(script);

const KEEPING = [
  '## Keeping this map current',
  '',
  '- Add a line when a doc is added.',
  '',
].join('\n');

function repository(t, files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'factory-doc-map-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }
  return root;
}

function agents(mapLines, after = KEEPING) {
  return ['# example', '', '## Map', '', ...mapLines, '', after].join('\n');
}

function validTree() {
  return {
    'AGENTS.md': agents([
      'Before any change:',
      '',
      '- Read `CONTRIBUTING.md` when making any change here.',
      '',
      'How it works:',
      '',
      '- Read `docs/internals.md`, section "Diff engine (core/)", when changing how findings are matched.',
      '- Read `docs/internals.md`, section "Java preset", when working on the Java preset.',
      '',
      'Using it:',
      '',
      '- Read `README.md` when you need what this project does for its users.',
      '- Read `docs/rules.md` when changing a rule.',
      '',
      'Parts below:',
      '',
      '- Read `engine/README.md` when working on the engine.',
    ]),
    'CONTRIBUTING.md': '# Contributing\n',
    'README.md': '# Example\n',
    'docs/internals.md': '# Internals\n\n## Diff engine (`core/`)\n\n## Java preset\n',
    'docs/rules.md': '# Rules\n\nSee [naming](rules/naming.md) and [size][size].\n\n[size]: rules/size.md\n',
    'docs/rules/naming.md': '# Naming\n',
    'docs/rules/size.md': '# Size\n',
    'engine/README.md': '# Engine\n',
  };
}

function problemsOf(t, files) {
  return checkDocMap(repository(t, files)).problems;
}

test('a map in the fixed form passes, and index pages reach their member pages', (t) => {
  const result = checkDocMap(repository(t, validTree()));

  assert.deepEqual(result.problems, []);
  assert.equal(result.reached, result.total);
});

test('the command exits 0 for a passing tree and 1 for a failing one', (t) => {
  const passing = spawnSync(process.execPath, [script, repository(t, validTree())], {
    encoding: 'utf8',
  });
  const failing = spawnSync(process.execPath, [script, repository(t, { 'README.md': '# x\n' })], {
    encoding: 'utf8',
  });

  assert.equal(passing.status, 0, passing.stdout);
  assert.match(passing.stdout, /Doc map passes: 8 of 8 Markdown files reached/);
  assert.equal(failing.status, 1);
  assert.match(failing.stdout, /the repository root has no AGENTS\.md/);
});

test('a doc that no map line or linked doc reaches is reported', (t) => {
  const problems = problemsOf(t, { ...validTree(), 'docs/orphan.md': '# Orphan\n' });

  assert.deepEqual(problems, ['docs/orphan.md: no map line or linked doc reaches this file']);
});

test('a "Not mapped" line excludes files from the reachability check', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = tree['AGENTS.md'].replace(
    '- Add a line when a doc is added.',
    '- Not mapped: `.github/**`, `**/fixtures/*.md`.',
  );
  tree['.github/notes/v1.md'] = '# v1\n';
  tree['engine/fixtures/sample.md'] = '# sample\n';

  assert.deepEqual(problemsOf(t, tree), []);
});

test('lines that break the fixed shape are reported', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = agents([
    'Using it:',
    '',
    '- Read `README.md` and `CONTRIBUTING.md` when starting.',
    '- Read `README.md` before starting.',
    '- Read `README.md` when starting. It is long.',
    '- Read `docs/` when working on docs.',
    '- Read `skills/<name>/SKILL.md` when changing a skill.',
    '- Read `docs/missing.md` when lost.',
    '- Read `docs/internals.md`, section "No such heading", when lost.',
  ]);
  const problems = problemsOf(t, tree).filter((problem) => problem.startsWith('AGENTS.md'));

  assert.match(problems[0], /AGENTS\.md:7: not a map line/);
  assert.match(problems[1], /AGENTS\.md:8: not a map line/);
  assert.match(problems[2], /AGENTS\.md:9: a map line is one sentence/);
  assert.match(problems[3], /AGENTS\.md:10: "docs\/" must be one existing file/);
  assert.match(problems[4], /AGENTS\.md:11: "skills\/<name>\/SKILL\.md" must be one existing file/);
  assert.match(problems[5], /AGENTS\.md:12: "docs\/missing\.md" is not an existing file/);
  assert.match(problems[6], /AGENTS\.md:13: "docs\/internals\.md" has no heading "No such heading"/);
});

test('labels come from the fixed list, in order, and none is empty', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = agents([
    'Using it:',
    '',
    '- Read `README.md` when you need what this project does.',
    '',
    'Presets:',
    '',
    'Before any change:',
    '',
    '- Read `CONTRIBUTING.md` when making any change here.',
    '',
    'Releasing:',
  ]);
  const problems = problemsOf(t, tree).filter((problem) => problem.startsWith('AGENTS.md'));

  assert.match(problems[0], /AGENTS\.md:9: not a map line/);
  assert.match(problems[1], /AGENTS\.md:11: label "Before any change:" is out of order/);
  assert.match(problems[2], /label "Releasing:" has no lines/);
});

test('group membership and order are checked where they are mechanical', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = agents([
    'How it works:',
    '',
    '- Read `engine/README.md` when working on the engine.',
    '- Read `docs/internals.md`, section "Java preset", when working on the Java preset.',
    '- Read `docs/internals.md`, section "Diff engine (core/)", when changing how findings are matched.',
    '',
    'Parts below:',
    '',
    '- Read `README.md` when you need what this project does.',
  ]);
  const problems = problemsOf(t, tree).filter((problem) => problem.startsWith('AGENTS.md'));

  assert.match(problems[0], /AGENTS\.md:7: "engine\/README\.md" is in a subdirectory, so it goes under "Parts below:"/);
  assert.match(problems[1], /AGENTS\.md:13: "README\.md" is at this level/);
  assert.match(problems[2], /AGENTS\.md:8: lines under "How it works:" are sorted by path/);
  assert.match(problems[3], /AGENTS\.md:9: lines under "How it works:" are sorted by path/);
});

test('the map heading and the keeping-current section are required at the root', (t) => {
  const withoutKeeping = validTree();
  withoutKeeping['AGENTS.md'] = withoutKeeping['AGENTS.md'].replace(KEEPING, '## Rules\n');
  const withIntro = validTree();
  withIntro['AGENTS.md'] = withIntro['AGENTS.md'].replace('## Map', 'Start here.\n\n## Map');

  assert.deepEqual(problemsOf(t, withoutKeeping), [
    'AGENTS.md:1: "## Keeping this map current" must come directly after the map',
  ]);
  assert.match(problemsOf(t, withIntro)[0], /AGENTS\.md:3: "## Map" must come directly after the title/);
});

test('a lower AGENTS.md is followed, and one that only points to a single file is rejected', (t) => {
  const tree = validTree();
  tree['AGENTS.md'] = tree['AGENTS.md'].replace(
    '- Read `engine/README.md` when working on the engine.',
    '- Read `engine/AGENTS.md` when working on the engine.',
  );
  tree['engine/AGENTS.md'] = [
    '# engine',
    '',
    '## Map',
    '',
    'Using it:',
    '',
    '- Read `README.md` when working on the engine.',
    '',
  ].join('\n');
  const pointerOnly = problemsOf(t, tree);
  tree['engine/AGENTS.md'] += '\n## Rules\n\n- Keep allocations out of the scan loop.\n';

  assert.deepEqual(pointerOnly, [
    'engine/AGENTS.md:1: this file only points to one other file; link that file from the map above and remove this one',
  ]);
  assert.deepEqual(problemsOf(t, tree), []);
});

test('same-type links reach the lower file and must name a file of the same type', (t) => {
  const tree = validTree();
  tree['CONTRIBUTING.md'] = [
    '# Contributing',
    '',
    'More specific:',
    '',
    '- `engine/CONTRIBUTING.md` for the engine.',
    '- `engine/README.md` for the engine.',
    '',
  ].join('\n');
  tree['engine/CONTRIBUTING.md'] = '# Contributing to the engine\n';

  assert.deepEqual(problemsOf(t, tree), [
    'CONTRIBUTING.md:6: "engine/README.md" is not a CONTRIBUTING.md',
  ]);
});
