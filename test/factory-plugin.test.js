'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const skillsRoot = path.resolve(__dirname, '..', 'plugins', 'factory', 'skills');
const skillNames = fs
  .readdirSync(skillsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

function readSkill(name) {
  const text = fs.readFileSync(path.join(skillsRoot, name, 'SKILL.md'), 'utf8');
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  assert.ok(match, `${name}: SKILL.md starts with frontmatter`);
  const fields = {};
  for (const line of match[1].split('\n')) {
    const field = /^([A-Za-z-]+):\s*(.*)$/.exec(line);
    if (field) {
      fields[field[1]] = field[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  return { text, fields, body: text.slice(match[0].length) };
}

function markdownFiles(directory) {
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...markdownFiles(full));
    } else if (entry.name.endsWith('.md')) {
      found.push(full);
    }
  }
  return found;
}

function withoutCode(text) {
  return text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
}

const skills = new Map(skillNames.map((name) => [name, readSkill(name)]));
const saysWhen = (name) => /\bUse (it )?when\b/i.test(skills.get(name).fields.description || '');
const helpers = skillNames.filter((name) => skills.get(name).fields['user-invocable'] === 'false' && !saysWhen(name));

test('every factory skill is named after its folder and has a usable description', () => {
  for (const [name, skill] of skills) {
    assert.equal(skill.fields.name, name, `${name}: frontmatter name matches the folder`);
    const description = skill.fields.description || '';
    assert.ok(description.length >= 40, `${name}: has a description`);
    assert.ok(description.length <= 1024, `${name}: description is at most 1024 characters`);
    assert.ok(!/[<>]/.test(description), `${name}: description has no angle brackets`);
  }
});

test('every factory skill a person can invoke says when to use it', () => {
  for (const [name, skill] of skills) {
    if (skill.fields['user-invocable'] !== 'false') {
      assert.ok(saysWhen(name), `${name}: description says "Use when"`);
    }
  }
});

test('no factory skill turns model invocation off', () => {
  for (const [name, skill] of skills) {
    assert.equal(skill.fields['disable-model-invocation'], undefined, `${name}: model invocation stays on`);
  }
});

test('every helper skill without a "Use when" is loaded by name from another skill', () => {
  for (const helper of helpers) {
    const users = skillNames.filter(
      (name) =>
        name !== helper &&
        markdownFiles(path.join(skillsRoot, name))
          .filter((file) => path.basename(file) !== 'SOURCES.md')
          .some((file) => fs.readFileSync(file, 'utf8').includes(`\`${helper}\``)),
    );
    assert.ok(users.length > 0, `${helper}: no other skill names it, so nothing can load it`);
  }
});

test('every factory skill has a decision record', () => {
  for (const name of skillNames) {
    assert.ok(fs.existsSync(path.join(skillsRoot, name, 'SOURCES.md')), `${name}: has SOURCES.md`);
  }
});

test('every relative link in a factory skill resolves', () => {
  for (const name of skillNames) {
    for (const file of markdownFiles(path.join(skillsRoot, name))) {
      const text = withoutCode(fs.readFileSync(file, 'utf8'));
      for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
        const target = match[1].split('#')[0];
        if (target === '' || /^[a-z]+:/i.test(target)) {
          continue;
        }
        const resolved = path.resolve(path.dirname(file), target);
        assert.ok(fs.existsSync(resolved), `${path.relative(skillsRoot, file)}: link to ${target} resolves`);
      }
    }
  }
});

test('every skill a factory skill tells the agent to load exists in the plugin', () => {
  for (const [name, skill] of skills) {
    for (const match of skill.body.matchAll(/\b[Ll]oad(?:s|ing)? (?:the )?`([a-z][a-z0-9-]+)`/g)) {
      assert.ok(skills.has(match[1]), `${name}: loads \`${match[1]}\`, which is not a factory skill`);
    }
  }
});
