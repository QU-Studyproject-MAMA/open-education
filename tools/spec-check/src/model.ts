// Reads the spec, the test files, the glossary and the contract into plain data.
// Problems that show up while reading the spec are returned as findings.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, basename, sep } from 'node:path';
import { parseBlocks, parseMarkers, requirementText, hashOf, OBLIGATION } from './markdown.ts';
import type { Flag } from './markdown.ts';

export interface Config {
  root: string; // absolute; every other path is relative to it
  spec: string;
  tests: { roots: string[]; pattern: string };
  glossary?: string;
  contract?: { file: string; requireAll: boolean };
}

export interface Finding {
  code: string;
  severity: 'error' | 'warning';
  file: string;
  line: number;
  message: string;
}

export interface Requirement {
  id: string;
  flag: Flag | null;
  file: string;
  line: number;
  chapter: string | null;
  text: string;
  hash: string;
}

export interface Location {
  file: string;
  line: number;
}

export interface Spec {
  requirements: Map<string, Requirement>;
  ops: { op: string; file: string; line: number }[];
  texts: (Location & { text: string })[]; // every block, for the glossary check
  findings: Finding[];
}

export interface Citation {
  id: string;
  hash: string | null;
  file: string;
  line: number;
}

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'coverage']);

const posix = (path: string) => path.split(sep).join('/');

function walk(root: string, dir: string): string[] {
  const absolute = join(root, dir);
  if (!existsSync(absolute)) return [];
  const files: string[] = [];
  for (const entry of readdirSync(absolute, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const rel = posix(join(dir, entry.name));
    if (entry.isDirectory()) files.push(...walk(root, rel));
    else if (entry.isFile()) files.push(rel);
  }
  return files.sort();
}


export function loadSpec(config: Config): Spec {
  const spec: Spec = {
    requirements: new Map(),
    ops: [],
    texts: [],
    findings: [],
  };
  const error = (code: string, file: string, line: number, message: string) =>
    spec.findings.push({ code, severity: 'error', file, line, message });
  const warning = (code: string, file: string, line: number, message: string) =>
    spec.findings.push({ code, severity: 'warning', file, line, message });

  if (!existsSync(join(config.root, config.spec)) || !statSync(join(config.root, config.spec)).isDirectory()) {
    error('spec-missing', config.spec, 0, `spec folder "${config.spec}" not found; pick the folder with --dir, e.g. --dir frontend`);
    return spec;
  }

  const fileNumbers = new Map<number, string>();
  const files = walk(config.root, config.spec).filter((f) => f.endsWith('.md'));

  for (const file of files) {
    const inner = file.slice(config.spec.replace(/\/$/, '').length + 1).split('/');
    const chapter = inner.length > 1 && /^\d+-/.test(inner[0]) ? inner[0] : null;
    const numberMatch = basename(file).match(/^(\d+)-/);
    const fileNumber = numberMatch ? Number(numberMatch[1]) : null;

    if (fileNumber !== null) {
      const other = fileNumbers.get(fileNumber);
      if (other) error('file-number-duplicate', file, 1, `file number ${fileNumber} is also used by ${other}`);
      else fileNumbers.set(fileNumber, file);
    }

    for (const block of parseBlocks(readFileSync(join(config.root, file), 'utf8'))) {
      const markers = parseMarkers(block.raw);
      const text = requirementText(block.raw);
      if (text) spec.texts.push({ file, line: block.line, text });

      for (const marker of markers) {
        if (marker.kind === 'invalid') {
          error('marker-syntax', file, block.line, `unreadable marker ${marker.text}`);
        } else if (marker.kind === 'op') {
          spec.ops.push({ op: marker.op, file, line: block.line });
        }
      }

      const reqs = markers.filter((m) => m.kind === 'req');
      const none = markers.some((m) => m.kind === 'none');

      if ((reqs.length > 0 || none) && text === '') {
        error('marker-alone', file, block.line, 'requirement marker stands in a block without text; put it at the end of the requirement it marks');
        continue;
      }
      if (reqs.length > 0 && none) {
        error('marker-conflict', file, block.line, 'a block cannot carry both an ID and "req none"');
        continue;
      }
      if (reqs.length > 1) {
        error('id-multiple', file, block.line, `one block carries ${reqs.length} IDs (${reqs.map((r) => r.id).join(', ')}); split it into one requirement per block`);
        continue;
      }

      if (reqs.length === 1) {
        const { id, flag } = reqs[0];
        const major = Number(id.split('.')[0]);
        if (fileNumber === null) {
          error('id-file', file, block.line, `requirement ${id} stands in a file without a number; requirements live in numbered files`);
        } else if (major !== fileNumber) {
          error('id-file', file, block.line, `requirement ${id} does not match the file number ${fileNumber}`);
        }
        const first = spec.requirements.get(id);
        if (first) {
          error('id-duplicate', file, block.line, `requirement ${id} is already defined at ${first.file}:${first.line}`);
          continue;
        }
        spec.requirements.set(id, { id, flag, file, line: block.line, chapter, text, hash: hashOf(text) });
        if (!OBLIGATION.test(text)) {
          warning('req-no-obligation', file, block.line, `requirement ${id} contains no "muss", "darf" or "dürfen"`);
        }
      } else if (!none && block.kind !== 'heading' && block.kind !== 'quote' && OBLIGATION.test(text)) {
        error('obligation-unmarked', file, block.line, 'obligation ("muss", "darf", "dürfen") without an ID; add one, or mark the block <!-- req none --> if it is not a requirement');
      }
    }
  }

  return spec;
}

const CITATION = /\breq\s+(\d+\.\d+)(?:\s+#([0-9a-f]{8})(?![0-9a-f]))?/g;

export function loadCitations(config: Config): Citation[] {
  const pattern = new RegExp(config.tests.pattern);
  const citations: Citation[] = [];
  for (const root of config.tests.roots) {
    for (const file of walk(config.root, root)) {
      if (!pattern.test(file)) continue;
      const source = readFileSync(join(config.root, file), 'utf8');
      const lineStarts = [0];
      for (let i = 0; i < source.length; i++) if (source[i] === '\n') lineStarts.push(i + 1);
      for (const match of source.matchAll(CITATION)) {
        let line = 0;
        while (line + 1 < lineStarts.length && lineStarts[line + 1] <= (match.index ?? 0)) line++;
        citations.push({ id: match[1], hash: match[2] ?? null, file, line: line + 1 });
      }
    }
  }
  return citations;
}

/** Reads the glossary table: the "Begriff" column and the comma-separated "Vermeiden" column. */
export function loadGlossary(config: Config): { term: string; avoid: string[] }[] {
  if (!config.glossary) return [];
  const source = readFileSync(join(config.root, config.glossary), 'utf8');
  const entries: { term: string; avoid: string[] }[] = [];
  let termColumn = -1;
  let avoidColumn = -1;
  for (const line of source.split(/\r?\n/)) {
    if (!/^\s*\|/.test(line)) {
      termColumn = avoidColumn = -1;
      continue;
    }
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.replace(/[*`]/g, '').trim());
    const lower = cells.map((c) => c.toLowerCase());
    if (lower.includes('begriff') && lower.includes('vermeiden')) {
      termColumn = lower.indexOf('begriff');
      avoidColumn = lower.indexOf('vermeiden');
      continue;
    }
    if (termColumn < 0 || /^[\s|:-]+$/.test(line)) continue;
    const avoid = (cells[avoidColumn] ?? '').split(/[,;]/).map((a) => a.trim()).filter(Boolean);
    if (cells[termColumn] && avoid.length) entries.push({ term: cells[termColumn], avoid });
  }
  return entries;
}

/** Collects the operationIds of an OpenAPI document in JSON form. */
export function loadOperations(config: Config): Set<string> {
  if (!config.contract) return new Set();
  const document = JSON.parse(readFileSync(join(config.root, config.contract.file), 'utf8'));
  const ops = new Set<string>();
  const methods = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];
  for (const item of Object.values(document.paths ?? {}) as Record<string, { operationId?: string }>[]) {
    for (const method of methods) {
      const id = item?.[method]?.operationId;
      if (id) ops.add(id);
    }
  }
  return ops;
}
