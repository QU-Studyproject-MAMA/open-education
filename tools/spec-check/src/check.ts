// Compares the spec with the tests, the contract and the glossary.

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadSpec, loadCitations, loadGlossary, loadOperations } from './model.ts';
import type { Config, Finding, Spec, Citation } from './model.ts';

export interface ChapterSummary {
  chapter: string;
  total: number;
  tested: number;
  review: number;
  planned: number;
  uncovered: number;
}

export interface Result {
  findings: Finding[];
  chapters: ChapterSummary[];
  spec: Spec;
  citations: Citation[];
}

export const citationOf = (id: string, hash: string) => `req ${id} #${hash}`;

export function check(config: Config): Result {
  const spec = loadSpec(config);
  const citations = loadCitations(config);
  const findings: Finding[] = [...spec.findings];
  const error = (code: string, file: string, line: number, message: string) =>
    findings.push({ code, severity: 'error', file, line, message });
  const warning = (code: string, file: string, line: number, message: string) =>
    findings.push({ code, severity: 'warning', file, line, message });

  // Tests against the spec
  const cited = new Set<string>();
  for (const c of citations) {
    const requirement = spec.requirements.get(c.id);
    if (!requirement) {
      error('cite-unknown', c.file, c.line, `cites requirement ${c.id}, which the spec does not define; cite the requirement that replaced it, or delete the test`);
    } else {
      cited.add(c.id);
      if (c.hash === null) {
        error('cite-no-hash', c.file, c.line, `citation of ${c.id} has no hash; write "${citationOf(c.id, requirement.hash)}"`);
      } else if (c.hash !== requirement.hash) {
        error('cite-stale', c.file, c.line, `requirement ${c.id} changed since this test cited it. Read the test against the current wording, fix it if needed, then cite "${citationOf(c.id, requirement.hash)}". Current wording: "${requirement.text}"`);
      }
    }
  }

  // Spec against the tests
  for (const r of spec.requirements.values()) {
    if (r.flag === null && !cited.has(r.id)) {
      error('req-uncovered', r.file, r.line, `requirement ${r.id} has no test; write one, or flag it "planned" (test still missing) or "review" (only a reviewer can check it)`);
    }
    if (r.flag === 'planned' && cited.has(r.id)) {
      error('planned-but-tested', r.file, r.line, `requirement ${r.id} is flagged "planned" but a test cites it; remove the flag`);
    }
  }

  // Coverage per chapter, for the report
  const chapters: ChapterSummary[] = [];
  const names = new Set<string>();
  for (const r of spec.requirements.values()) if (r.chapter) names.add(r.chapter);
  for (const chapter of [...names].sort()) {
    const reqs = [...spec.requirements.values()].filter((r) => r.chapter === chapter);
    chapters.push({
      chapter,
      total: reqs.length,
      tested: reqs.filter((r) => cited.has(r.id) && r.flag !== 'planned').length,
      review: reqs.filter((r) => r.flag === 'review' && !cited.has(r.id)).length,
      planned: reqs.filter((r) => r.flag === 'planned').length,
      uncovered: reqs.filter((r) => r.flag === null && !cited.has(r.id)).length,
    });
  }

  // Configured files that are missing: report them instead of skipping their checks silently
  const contractFile = config.contract?.file;
  if (contractFile && !existsSync(join(config.root, contractFile))) {
    error('config-file-missing', 'spec-check.json', 0, `contract "${contractFile}" not found; add it or remove "contract" from the configuration`);
  }
  if (config.glossary && !existsSync(join(config.root, config.glossary))) {
    error('config-file-missing', 'spec-check.json', 0, `glossary "${config.glossary}" not found; add it or remove "glossary" from the configuration`);
  }

  // Spec against the contract
  if (config.contract && existsSync(join(config.root, config.contract.file))) {
    const ops = loadOperations(config);
    const referenced = new Set<string>();
    for (const ref of spec.ops) {
      referenced.add(ref.op);
      if (!ops.has(ref.op)) error('op-unknown', ref.file, ref.line, `operation "${ref.op}" is not in the contract (${config.contract.file})`);
    }
    if (config.contract.requireAll) {
      for (const op of [...ops].sort()) {
        if (!referenced.has(op)) warning('op-uncovered', config.contract.file, 0, `operation "${op}" has no <!-- op ${op} --> in the spec`);
      }
    }
  }

  // Spec against the glossary
  const glossary = config.glossary && existsSync(join(config.root, config.glossary)) ? loadGlossary(config) : [];
  for (const { term, avoid } of glossary) {
    for (const word of avoid) {
      const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu');
      for (const t of spec.texts) {
        if (pattern.test(t.text)) warning('term-avoided', t.file, t.line, `"${word}" is on the glossary's avoid list; use "${term}"`);
      }
    }
  }

  findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.code.localeCompare(b.code));
  return { findings, chapters, spec, citations };
}

/** The next free ID for a file number: one above the highest ID with that number. */
export function nextId(spec: Spec, fileNumber: number): string {
  let highest = 0;
  for (const id of spec.requirements.keys()) {
    const [major, minor] = id.split('.').map(Number);
    if (major === fileNumber) highest = Math.max(highest, minor);
  }
  return `${fileNumber}.${highest + 1}`;
}
