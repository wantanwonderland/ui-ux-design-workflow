#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { lstatSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseDocument } from 'yaml';
import { skillsAwaitingApproval } from './review.mjs';
import sources from '../team-skills.json' with { type: 'json' };

const allSkills = sources.flatMap(({ skills }) => skills);
const skillDirectories = [
  join(homedir(), '.agents', 'skills'),
  join(process.env.CODEX_HOME?.trim() || join(homedir(), '.codex'), 'skills'),
];

function installed(name) {
  return skillDirectories.some((directory) => {
    const file = join(directory, name, 'SKILL.md');
    if (!statSync(file, { throwIfNoEntry: false })?.isFile()) return false;
    const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(readFileSync(file, 'utf8'));
    if (!frontmatter) return false;
    const fields = parseDocument(frontmatter[1]);
    return !fields.errors.length && fields.get('name') === name && Boolean(fields.get('description'));
  });
}

function availableToInstall(name) {
  if (installed(name)) return false;
  const existingPath = skillDirectories.map((dir) => join(dir, name))
    .find((path) => lstatSync(path, { throwIfNoEntry: false }));
  if (existingPath) console.error(`Check ${existingPath}. A path exists there without a usable SKILL.md.`);
  return !existingPath;
}

async function install(approval) {
  const cli = createRequire(import.meta.url).resolve('skills/bin/cli.mjs');
  const before = allSkills.filter(installed);
  const failedSources = [];
  console.log(`UI/UX Design Workflow for Codex. Found ${before.length} of ${allSkills.length} team skills.`);

  const groups = sources.map(({ source, skills }) => ({ source, skills: skills.filter(availableToInstall) }))
    .filter(({ skills }) => skills.length);
  const deferred = await skillsAwaitingApproval(groups, approval);
  for (const { source, skills } of groups) {
    const available = skills.filter((name) => !deferred.has(name) && availableToInstall(name));
    if (!available.length) continue;

    console.log(`Installing ${available.join(', ')}`);
    const result = spawnSync(process.execPath, [
      cli, 'add', source, '--skill', ...available, '--agent', 'codex', '--global', '--yes', '--quiet',
    ], { stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.signal) throw new Error(`Installation interrupted by ${result.signal}.`);
    if (result.status !== 0) failedSources.push(source);
  }

  const remaining = allSkills.filter((name) => !deferred.has(name) && !installed(name));
  if (failedSources.length || remaining.length) {
    if (failedSources.length) console.error(`Installer errors from ${failedSources.join(', ')}`);
    if (remaining.length) console.error(`Still missing ${remaining.length} skill(s): ${remaining.join(', ')}`);
    console.error('After resolving the error, run the same command again to install missing skills.');
    process.exitCode = 1;
    return;
  }
  if (deferred.size) {
    console.log(`${allSkills.length - deferred.size} of ${allSkills.length} skills ready. Awaiting approval: ${[...deferred].join(', ')}`);
    process.exitCode = 2;
    return;
  }
  console.log(`Ready for Codex: ${allSkills.length} skills. Added ${allSkills.length - before.length}, already installed ${before.length}.`);
}

const args = process.argv.slice(2);
const approval = args.length === 1 && /^--approve-review=([0-9a-f]{16})$/.exec(args[0]);
if (args.length === 0 || approval) {
  try {
    await install(approval ? approval[1] : undefined);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
} else if (args.length === 1 && args[0] === '--list') {
  for (const { source, skills } of sources) console.log(`${source}\n  ${skills.join(', ')}`);
  console.log(`${allSkills.length} skills in total.`);
} else if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log('ui-ux-design-workflow [--list | --approve-review=CODE]\nInstall missing team skills for your Codex account. Use --list to preview the sources.');
} else {
  console.error('Usage: ui-ux-design-workflow [--list | --help | --approve-review=CODE]');
  process.exitCode = 2;
}
