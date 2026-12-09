#!/usr/bin/env node
// spec-check: keeps the spec, the tests, the contract and the glossary from drifting apart.
// Usage: node tools/spec-check/src/cli.ts <check|next|cite|help> [--dir <folder>] [options]

import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { check, nextId, citationOf } from './check.ts';
import type { Result } from './check.ts';
import { loadSpec } from './model.ts';
import type { Config } from './model.ts';

const HELP = `spec-check: keeps spec, tests, contract and glossary from drifting apart

  check [--format text|markdown]                   run every check; exit 1 on errors
  next <file-number>                               print the next free requirement ID, e.g. "next 31"
  cite <id>                                        print the citation a test writes, e.g. "cite 31.4"
  help                                             show this text

  --dir <folder>    folder that holds spec/ and its tests (default: current folder)
  --config <file>   configuration (default: spec-check.json in that folder)`;

function loadConfig(dir: string, path: string | undefined): Config {
  const base = resolve(dir);
  const file = path ? resolve(path) : join(base, 'spec-check.json');
  if (path && !existsSync(file)) throw new Error(`config file ${path} not found`);
  const raw = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  return {
    root: existsSync(file) ? dirname(file) : base,
    spec: raw.spec ?? 'spec',
    tests: {
      roots: raw.tests?.roots ?? ['src', 'test', 'tests', 'e2e'],
      pattern: raw.tests?.pattern ?? '\\.(test|spec|e2e-spec)\\.[cm]?[jt]sx?$',
    },
    glossary: raw.glossary,
    contract: raw.contract ? { file: raw.contract.file, requireAll: raw.contract.requireAll ?? false } : undefined,
  };
}

function text(result: Result): string {
  const lines = result.findings.map((f) => `${f.file}:${f.line}  ${f.severity}  ${f.code}  ${f.message}`);
  const total = result.spec.requirements.size;
  const errors = result.findings.filter((f) => f.severity === 'error').length;
  const warnings = result.findings.length - errors;
  lines.push('', `${total} requirements in ${result.chapters.length} chapters, ${result.citations.length} citations in tests: ${errors} errors, ${warnings} warnings`);
  for (const c of result.chapters) {
    lines.push(`  ${c.chapter}: ${c.total} requirements, ${c.tested} tested, ${c.review} review only, ${c.planned} planned, ${c.uncovered} uncovered`);
  }
  return lines.join('\n');
}

function markdown(result: Result, folder: string): string {
  const errors = result.findings.filter((f) => f.severity === 'error').length;
  const lines = [
    `### Spec-Check: ${folder}`,
    '',
    `${errors} errors, ${result.findings.length - errors} warnings.`,
    '',
    '| Chapter | Requirements | Tested | Review only | Planned | Uncovered |',
    '|---|---|---|---|---|---|',
    ...result.chapters.map((c) => `| ${c.chapter} | ${c.total} | ${c.tested} | ${c.review} | ${c.planned} | ${c.uncovered} |`),
  ];
  if (result.findings.length) {
    lines.push('', '| Location | Severity | Check | Message |', '|---|---|---|---|');
    for (const f of result.findings) {
      lines.push(`| \`${f.file}:${f.line}\` | ${f.severity} | ${f.code} | ${f.message.replace(/\|/g, '\\|')} |`);
    }
  }
  return lines.join('\n');
}

function main(argv: string[]): number {
  const args = [...argv];
  const option = (name: string): string | undefined => {
    const i = args.indexOf(name);
    if (i < 0) return undefined;
    const value = args[i + 1];
    args.splice(i, 2);
    return value;
  };

  const dir = option('--dir') ?? '.';
  const configPath = option('--config');
  const format = option('--format') ?? 'text';
  const [command = 'check', argument] = args;

  if (command === 'help' || command === '--help') {
    console.log(HELP);
    return 0;
  }
  const config = loadConfig(dir, configPath);

  if (command === 'check') {
    const result = check(config);
    console.log(format === 'markdown' ? markdown(result, basename(config.root)) : text(result));
    return result.findings.some((f) => f.severity === 'error') ? 1 : 0;
  }
  if (command === 'next') {
    if (!argument || !/^\d+$/.test(argument)) throw new Error('usage: next <file-number>, e.g. next 31');
    console.log(nextId(loadSpec(config), Number(argument)));
    return 0;
  }
  if (command === 'cite') {
    const requirement = argument ? loadSpec(config).requirements.get(argument) : undefined;
    if (!requirement) throw new Error(`requirement ${argument ?? '(none given)'} not found in the spec`);
    console.log(citationOf(requirement.id, requirement.hash));
    return 0;
  }
  throw new Error(`unknown command "${command}"\n\n${HELP}`);
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (e) {
  console.error(`spec-check: ${(e as Error).message}`);
  process.exitCode = 2;
}
