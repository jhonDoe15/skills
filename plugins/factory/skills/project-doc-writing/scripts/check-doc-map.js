#!/usr/bin/env node
'use strict';

// Checks a repository's doc map against the fixed form that
// project-doc-writing describes. Usage: node check-doc-map.js [repository root]
// Exits 0 when the tree passes, 1 when it has problems, 2 on a usage error.

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const LABELS = [
  'Before any change:',
  'How it works:',
  'Using it:',
  'Releasing:',
  'Parts below:',
];
const MAP_HEADING = '## Map';
const KEEPING_HEADING = '## Keeping this map current';
const MAP_LINE = /^- Read `([^`]+)`(?:, section "([^"]+)",)? when ([^`]+)\.$/;
const SAME_TYPE_LABEL = 'More specific:';
const SAME_TYPE_LINE = /^- `([^`]+)` for ([^`]+)\.$/;
const SKIPPED_DIRECTORIES = new Set(['.git', 'node_modules']);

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

function globToRegExp(glob) {
  const escaped = glob.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  const pattern = escaped
    .replace(/\*\*\//g, '\u0000')
    .replace(/\*\*/g, '\u0001')
    .replace(/\*/g, '[^/]*')
    .replace(/\u0000/g, '(?:.*/)?')
    .replace(/\u0001/g, '.*');
  return new RegExp(`^${pattern}$`);
}

function headingsOf(text) {
  const headings = [];
  let fenced = false;
  for (const line of text.split('\n')) {
    if (/^(```|~~~)/.test(line)) fenced = !fenced;
    const match = fenced ? null : /^#{1,6}\s+(.*?)\s*#*\s*$/.exec(line);
    if (match) headings.push(match[1].replace(/`/g, ''));
  }
  return headings;
}

// The map is everything between `## Map` and the next `##` heading.
function parseAgentsFile(root, file, problems) {
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n');
  const report = (lineNumber, message) => problems.push(`${file}:${lineNumber}: ${message}`);
  const content = lines
    .map((text, index) => ({ text: text.trimEnd(), number: index + 1 }))
    .filter(({ text }) => text.length > 0);
  const parsed = { file, entries: [], notMapped: [], hasKeepingSection: false, otherContent: false };

  if (content.length === 0 || !/^# \S/.test(content[0].text)) {
    report(1, 'the file must start with a "# " title');
    return parsed;
  }
  if (content.length < 2 || content[1].text !== MAP_HEADING) {
    report(content.length < 2 ? 1 : content[1].number,
      `"${MAP_HEADING}" must come directly after the title`);
    return parsed;
  }

  let position = 2;
  let label = null;
  let lastLabelIndex = -1;
  const seenLabels = new Set();
  for (; position < content.length && !/^## /.test(content[position].text); position += 1) {
    const { text, number } = content[position];
    if (LABELS.includes(text)) {
      const labelIndex = LABELS.indexOf(text);
      if (seenLabels.has(text)) report(number, `label "${text}" appears twice`);
      if (labelIndex < lastLabelIndex) {
        report(number, `label "${text}" is out of order; the order is ${LABELS.join(' ')}`);
      }
      if (label !== null && !parsed.entries.some((entry) => entry.label === label)) {
        report(number, `label "${label}" has no lines; omit an empty label`);
      }
      seenLabels.add(text);
      lastLabelIndex = Math.max(lastLabelIndex, labelIndex);
      label = text;
      continue;
    }
    const match = MAP_LINE.exec(text);
    if (!match) {
      report(number, 'not a map line; the shape is: - Read `<path>` when <trigger>. '
        + 'with an optional , section "<heading>", after the path');
      continue;
    }
    if (/[.!?]\s/.test(match[3])) report(number, 'a map line is one sentence');
    if (label === null) report(number, `the line must sit under one of: ${LABELS.join(' ')}`);
    parsed.entries.push({
      target: match[1], section: match[2] ?? null, label, number,
    });
  }
  if (label !== null && !parsed.entries.some((entry) => entry.label === label)) {
    report(content[Math.min(position, content.length) - 1].number,
      `label "${label}" has no lines; omit an empty label`);
  }

  if (position < content.length && content[position].text === KEEPING_HEADING) {
    parsed.hasKeepingSection = true;
    position += 1;
    for (; position < content.length && !/^## /.test(content[position].text); position += 1) {
      const { text } = content[position];
      if (text.startsWith('- Not mapped:')) {
        for (const glob of text.matchAll(/`([^`]+)`/g)) parsed.notMapped.push(glob[1]);
      }
    }
  }
  parsed.otherContent = position < content.length;
  return parsed;
}

function checkEntries(root, parsed, problems) {
  const directory = path.posix.dirname(parsed.file);
  const report = (number, message) => problems.push(`${parsed.file}:${number}: ${message}`);
  const resolved = [];
  const seen = new Set();

  for (const entry of parsed.entries) {
    if (/[*<>]/.test(entry.target) || entry.target.endsWith('/')) {
      report(entry.number, `"${entry.target}" must be one existing file, not a pattern or a directory`);
      continue;
    }
    const target = path.posix.normalize(path.posix.join(directory, entry.target));
    const absolute = path.join(root, target);
    if (target.startsWith('..') || !fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
      report(entry.number, `"${entry.target}" is not an existing file`);
      continue;
    }
    const key = `${target}\u0000${entry.section ?? ''}`;
    if (seen.has(key)) report(entry.number, `"${entry.target}" is listed twice`);
    seen.add(key);

    let sectionIndex = -1;
    if (entry.section !== null) {
      sectionIndex = headingsOf(fs.readFileSync(absolute, 'utf8')).indexOf(entry.section);
      if (sectionIndex === -1) {
        report(entry.number, `"${entry.target}" has no heading "${entry.section}"`);
      }
    }

    const below = entry.target.includes('/') && !entry.target.startsWith('docs/');
    if (below && entry.label !== null && entry.label !== 'Parts below:') {
      report(entry.number, `"${entry.target}" is in a subdirectory, so it goes under "Parts below:"`);
    }
    if (!below && entry.label === 'Parts below:') {
      report(entry.number, `"${entry.target}" is at this level, so it does not go under "Parts below:"`);
    }
    resolved.push({ ...entry, resolvedTarget: target, sectionIndex });
  }

  for (const label of LABELS) {
    const group = resolved.filter((entry) => entry.label === label);
    for (let index = 1; index < group.length; index += 1) {
      const previous = group[index - 1];
      const current = group[index];
      const byPath = Buffer.compare(Buffer.from(previous.target), Buffer.from(current.target));
      if (byPath > 0 || (byPath === 0 && previous.sectionIndex > current.sectionIndex)) {
        report(current.number, `lines under "${label}" are sorted by path, `
          + 'and lines for one file follow the order of its sections');
      }
    }
  }
  return resolved;
}

function markdownLinks(root, file, universe) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const directory = path.posix.dirname(file);
  const targets = new Set();
  const candidates = [
    ...[...text.matchAll(/\]\(\s*<?([^)\s>]+)>?[^)]*\)/g)].map((match) => match[1]),
    ...[...text.matchAll(/^\s*\[[^\]]+\]:\s*<?(\S+?)>?\s*$/gm)].map((match) => match[1]),
  ];
  for (const candidate of candidates) {
    const withoutAnchor = candidate.split('#')[0];
    if (withoutAnchor.length === 0 || /^[a-z][a-z0-9+.-]*:/i.test(withoutAnchor)) continue;
    let decoded = withoutAnchor;
    try {
      decoded = decodeURIComponent(withoutAnchor);
    } catch {
      decoded = withoutAnchor;
    }
    const target = decoded.startsWith('/')
      ? path.posix.normalize(decoded.slice(1))
      : path.posix.normalize(path.posix.join(directory, decoded));
    if (universe.has(target)) targets.add(target);
  }
  return targets;
}

// "More specific:" lines at the top of an upper file link lower files of the same type.
function sameTypeLinks(root, file, universe, problems) {
  const lines = fs.readFileSync(path.join(root, file), 'utf8').split('\n');
  const directory = path.posix.dirname(file);
  const targets = new Set();
  const start = lines.findIndex((line) => line.trim() === SAME_TYPE_LABEL);
  if (start === -1) return targets;
  let index = start + 1;
  while (index < lines.length && lines[index].trim().length === 0) index += 1;
  for (; index < lines.length && lines[index].startsWith('- '); index += 1) {
    const match = SAME_TYPE_LINE.exec(lines[index].trimEnd());
    if (!match) {
      problems.push(`${file}:${index + 1}: not a same-type link; `
        + 'the shape is: - `<path>` for <level>.');
      continue;
    }
    const target = path.posix.normalize(path.posix.join(directory, match[1]));
    if (!universe.has(target)) {
      problems.push(`${file}:${index + 1}: "${match[1]}" is not an existing Markdown file`);
    } else if (path.posix.basename(target) !== path.posix.basename(file)) {
      problems.push(`${file}:${index + 1}: "${match[1]}" is not a ${path.posix.basename(file)}`);
    } else {
      targets.add(target);
    }
  }
  return targets;
}

function checkDocMap(root) {
  const problems = [];
  const universe = new Set(listMarkdown(root));
  const rootMap = 'AGENTS.md';
  if (!fs.existsSync(path.join(root, rootMap))) {
    return { problems: [`${rootMap}: the repository root has no AGENTS.md`], reached: 0, total: universe.size };
  }
  universe.add(rootMap);

  const reached = new Set();
  const queue = [rootMap];
  const exclusions = [];
  while (queue.length > 0) {
    const file = queue.shift();
    if (reached.has(file)) continue;
    reached.add(file);
    const next = new Set([
      ...markdownLinks(root, file, universe),
      ...sameTypeLinks(root, file, universe, problems),
    ]);
    if (path.posix.basename(file) === 'AGENTS.md') {
      const parsed = parseAgentsFile(root, file, problems);
      const entries = checkEntries(root, parsed, problems);
      for (const entry of entries) {
        if (universe.has(entry.resolvedTarget)) next.add(entry.resolvedTarget);
      }
      if (file === rootMap) {
        if (!parsed.hasKeepingSection) {
          problems.push(`${file}:1: "${KEEPING_HEADING}" must come directly after the map`);
        }
        exclusions.push(...parsed.notMapped.map(globToRegExp));
      } else if (entries.length === 1 && !parsed.otherContent) {
        problems.push(`${file}:1: this file only points to one other file; `
          + 'link that file from the map above and remove this one');
      }
    }
    for (const target of next) if (!reached.has(target)) queue.push(target);
  }

  const unreached = [...universe]
    .filter((file) => !reached.has(file))
    .filter((file) => path.posix.basename(file) !== 'CLAUDE.md')
    .filter((file) => !exclusions.some((pattern) => pattern.test(file)))
    .sort();
  for (const file of unreached) {
    problems.push(`${file}: no map line or linked doc reaches this file`);
  }
  return { problems, reached: reached.size, total: universe.size };
}

function main(argv) {
  if (argv.length > 1) {
    process.stderr.write('Usage: node check-doc-map.js [repository root]\n');
    return 2;
  }
  const root = path.resolve(argv[0] ?? '.');
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    process.stderr.write(`Not a directory: ${root}\n`);
    return 2;
  }
  const { problems, reached, total } = checkDocMap(root);
  for (const problem of problems) process.stdout.write(`${problem}\n`);
  process.stdout.write(problems.length === 0
    ? `Doc map passes: ${reached} of ${total} Markdown files reached.\n`
    : `Doc map has ${problems.length} problem(s).\n`);
  return problems.length === 0 ? 0 : 1;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { checkDocMap, LABELS };
