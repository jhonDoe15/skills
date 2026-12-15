#!/usr/bin/env node
'use strict';

// Checks the few things about a repository's doc hierarchy that a script can
// check. Usage: node check-docs.js [repository root]
// Exits 0 when the docs pass, 1 when they have problems, 2 on a usage error.
//
// 1. Every doc that an AGENTS.md names exists.
// 2. No AGENTS.md holds nothing but a pointer to another file.
// 3. No doc repeats a line from the doc of the same type at a level above it.

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const INSTRUCTION_FILE = 'AGENTS.md';
const TYPED_FILES = new Set([
  'AGENTS.md',
  'CONTEXT.md',
  'CONTRIBUTING.md',
  'DECISIONS.md',
  'GLOSSARY.md',
  'REVIEW.md',
  'TAXONOMY.md',
  'TESTING.md',
  'VERIFICATION.md',
]);
const SKIPPED_DIRECTORIES = new Set(['.git', 'node_modules']);
const SHORTEST_REPEATED_LINE = 40;

function toPosix(relative) {
  return relative.split(path.sep).join('/');
}

function walkMarkdown(root, directory, found) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!SKIPPED_DIRECTORIES.has(entry.name)) walkMarkdown(root, absolute, found);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      found.push(toPosix(path.relative(root, absolute)));
    }
  }
  return found;
}

// Tracked and not-ignored files when the root is a Git work tree, every
// Markdown file otherwise.
function listMarkdown(root) {
  const tracked = spawnSync(
    'git',
    ['-C', root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard', '*.md'],
    { encoding: 'utf8' },
  );
  if (tracked.status === 0 && tracked.stdout.length > 0) {
    return tracked.stdout.split('\0').filter((file) => file.length > 0
      && fs.existsSync(path.join(root, file)));
  }
  return walkMarkdown(root, root, []);
}

// Lines of prose with their numbers. Headings, table rules and fenced code are
// left out, because they repeat between files without saying the same thing.
function proseLines(root, file) {
  const lines = [];
  let fenced = false;
  fs.readFileSync(path.join(root, file), 'utf8').split('\n').forEach((raw, index) => {
    const text = raw.trim();
    if (/^(```|~~~)/.test(text)) {
      fenced = !fenced;
      return;
    }
    if (fenced || text.length === 0 || /^#{1,6}\s/.test(text) || /^\|?[\s:|-]+\|?$/.test(text)) {
      return;
    }
    lines.push({ text, number: index + 1 });
  });
  return lines;
}

// Docs named in a line: backticked paths that end in .md, and the targets of
// Markdown links to .md files.
function namedDocs(text) {
  const names = new Set();
  for (const match of text.matchAll(/`([^`\s]+\.md)`/g)) names.add(match[1]);
  for (const match of text.matchAll(/\]\(\s*<?([^)\s>#]+\.md)(?:#[^)\s>]*)?>?[^)]*\)/g)) {
    if (!/^[a-z][a-z0-9+.-]*:/i.test(match[1])) names.add(match[1]);
  }
  return [...names].filter((name) => !/[*<>{}]/.test(name));
}

// A bare file name such as `GLOSSARY.md` names a file type: it has to exist
// somewhere at or below this folder. A path has to exist where it points.
function checkNamedDocs(root, file, universe, problems) {
  const directory = path.posix.dirname(file);
  const prefix = directory === '.' ? '' : `${directory}/`;
  const lines = proseLines(root, file);
  for (const { text, number } of lines) {
    for (const name of namedDocs(text)) {
      if (!name.includes('/')) {
        const exists = [...universe].some((candidate) => candidate.startsWith(prefix)
          && path.posix.basename(candidate) === name);
        if (!exists) {
          problems.push(`${file}:${number}: no "${name}" exists in or below this folder`);
        }
        continue;
      }
      const target = path.posix.normalize(path.posix.join(directory, name));
      if (target.startsWith('..') || !fs.existsSync(path.join(root, target))) {
        problems.push(`${file}:${number}: "${name}" does not exist`);
      }
    }
  }
  // The root file is the one a harness loads, so it may be a single pointer.
  if (directory !== '.' && lines.length === 1 && namedDocs(lines[0].text).length === 1) {
    problems.push(`${file}:${lines[0].number}: this file only points to another file; `
      + 'say it in the level above and remove this file');
  }
}

function nearestAbove(file, universe) {
  const name = path.posix.basename(file);
  let directory = path.posix.dirname(file);
  while (directory !== '.') {
    directory = path.posix.dirname(directory);
    const candidate = directory === '.' ? name : `${directory}/${name}`;
    if (universe.has(candidate)) return candidate;
  }
  return null;
}

function checkRepeats(root, file, universe, problems) {
  const upper = nearestAbove(file, universe);
  if (upper === null) return;
  const upperLines = new Set(proseLines(root, upper)
    .map(({ text }) => text)
    .filter((text) => text.length >= SHORTEST_REPEATED_LINE));
  for (const { text, number } of proseLines(root, file)) {
    if (upperLines.has(text)) {
      problems.push(`${file}:${number}: repeats a line from ${upper}; `
        + 'a lower file holds only what is specific to its level');
    }
  }
}

function checkDocs(root) {
  const problems = [];
  const universe = new Set(listMarkdown(root));
  const typed = [...universe].filter((file) => TYPED_FILES.has(path.posix.basename(file))).sort();
  for (const file of typed) {
    if (path.posix.basename(file) === INSTRUCTION_FILE) {
      checkNamedDocs(root, file, universe, problems);
    }
    checkRepeats(root, file, universe, problems);
  }
  return { problems, checked: typed.length };
}

function main(argv) {
  if (argv.length > 1) {
    process.stderr.write('Usage: node check-docs.js [repository root]\n');
    return 2;
  }
  const root = path.resolve(argv[0] ?? '.');
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    process.stderr.write(`Not a directory: ${root}\n`);
    return 2;
  }
  const { problems, checked } = checkDocs(root);
  for (const problem of problems) process.stdout.write(`${problem}\n`);
  process.stdout.write(problems.length === 0
    ? `Docs pass: ${checked} file(s) checked.\n`
    : `Docs have ${problems.length} problem(s).\n`);
  return problems.length === 0 ? 0 : 1;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { checkDocs };
