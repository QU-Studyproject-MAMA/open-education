import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { check, nextId } from '../src/check.ts';
import { loadSpec } from '../src/model.ts';
import type { Config } from '../src/model.ts';
import { hashOf, requirementText } from '../src/markdown.ts';

function project(files: Record<string, string>, extra: Partial<Config> = {}): Config {
  const root = mkdtempSync(join(tmpdir(), 'spec-check-'));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
  return {
    root,
    spec: 'spec',
    tests: { roots: ['src'], pattern: '\\.test\\.ts$' },
    ...extra,
  };
}

const codes = (config: Config) => check(config).findings.map((f) => f.code);
const hash = (wording: string) => hashOf(requirementText(wording));

const REQ = 'Ein Baustein muss einen Titel haben.';
const chapter = (body: string) => ({
  'spec/10-bausteine/10-summary.md': '# 10 Bausteine\n',
  'spec/10-bausteine/11-anlegen.md': `# 11 Anlegen\n\n${body}\n`,
});

test('a covered requirement with the right hash passes', () => {
  const config = project({
    ...chapter(`- ${REQ} <!-- req 11.1 -->`),
    'src/a.test.ts': `// req 11.1 #${hash(REQ)}\n`,
  });
  assert.deepEqual(codes(config), []);
});

test('a requirement without test and without flag is uncovered', () => {
  assert.deepEqual(codes(project(chapter(`- ${REQ} <!-- req 11.1 -->`))), ['req-uncovered']);
});

test('planned and review flags stand in for a missing test', () => {
  const config = project(chapter(`- ${REQ} <!-- req 11.1 planned -->\n- Ein Seminar muss Bausteine haben. <!-- req 11.2 review -->`));
  assert.deepEqual(codes(config), []);
});

test('a changed wording makes the citation stale and names the new hash', () => {
  const changed = 'Ein Baustein muss einen Titel mit höchstens 120 Zeichen haben.';
  const config = project({
    ...chapter(`- ${changed} <!-- req 11.1 -->`),
    'src/a.test.ts': `// req 11.1 #${hash(REQ)}\n`,
  });
  const findings = check(config).findings;
  assert.deepEqual(findings.map((f) => f.code), ['cite-stale']);
  assert.match(findings[0].message, new RegExp(`req 11\\.1 #${hash(changed)}`));
  assert.equal(findings[0].line, 1);
});

test('formatting, flags and Unicode form do not change the hash', () => {
  const plain = requirementText(`- ${REQ} <!-- req 11.1 -->`);
  assert.equal(hashOf(requirementText(`Ein **Baustein** muss einen\n  \`Titel\` haben. <!-- req 11.1 review -->`)), hashOf(plain));
  assert.equal(hashOf(requirementText('Ein Baustein dürfen'.normalize('NFD'))), hashOf(requirementText('Ein Baustein dürfen')));
});

test('citations of unknown IDs fail, citations without hash fail', () => {
  const config = project({
    ...chapter(`- ${REQ} <!-- req 11.1 -->`),
    'src/a.test.ts': `// req 11.1\n// req 11.7 #00000000\n`,
  });
  assert.deepEqual(codes(config).sort(), ['cite-no-hash', 'cite-unknown']);
});

test('a deleted requirement whose ID comes back with new wording leaves old citations stale', () => {
  const config = project({
    ...chapter('- Ein Seminar muss einen Titel haben. <!-- req 11.1 -->'),
    'src/a.test.ts': `// req 11.1 #${hash(REQ)}\n`,
  });
  assert.deepEqual(codes(config), ['cite-stale']);
});

test('a planned requirement that a test cites must lose its flag', () => {
  const config = project({
    ...chapter(`- ${REQ} <!-- req 11.1 planned -->`),
    'src/a.test.ts': `// req 11.1 #${hash(REQ)}\n`,
  });
  assert.deepEqual(codes(config), ['planned-but-tested']);
});

test('an obligation needs an ID or "req none"; a requirement without obligation warns', () => {
  const config = project(chapter(`Der Titel muss gesetzt sein.\n\nKapitel 30 regelt, was die Freigabe prüfen muss. <!-- req none -->\n\nDer Titel ist kurz. <!-- req 11.1 planned -->`));
  const findings = check(config).findings;
  assert.deepEqual(findings.map((f) => [f.code, f.severity]), [['obligation-unmarked', 'error'], ['req-no-obligation', 'warning']]);
});

test('"darf" counts as an obligation even when the verb parts are apart, inside words it does not', () => {
  const config = project(chapter('Ohne Titel darf ein Baustein nicht erscheinen.\n\nDas Mussfeld ist rot markiert.'));
  assert.deepEqual(codes(config), ['obligation-unmarked']);
});

test('IDs must match the file number, be unique and stand one per block', () => {
  const config = project({
    ...chapter(`- ${REQ} <!-- req 12.1 planned -->\n- ${REQ} <!-- req 11.1 planned --> <!-- req 11.2 planned -->`),
    'spec/10-bausteine/12-ansehen.md': `- Ein Seminar muss sichtbar sein. <!-- req 12.1 planned -->\n`,
  });
  assert.deepEqual(codes(config).sort(), ['id-duplicate', 'id-file', 'id-multiple']);
});

test('broken markers and markers without text are reported', () => {
  const config = project(chapter(`- ${REQ} <!-- req 11.1 plannd -->\n\n<!-- req 11.2 -->`));
  assert.deepEqual(codes(config).sort(), ['marker-alone', 'marker-syntax', 'obligation-unmarked']);
});

test('the report counts coverage per chapter', () => {
  const config = project({
    ...chapter(`- ${REQ} <!-- req 11.1 -->\n- Ein Seminar muss Bausteine haben. <!-- req 11.2 review -->\n- Ein Seminar muss einen Titel haben. <!-- req 11.3 planned -->`),
    'src/a.test.ts': `// req 11.1 #${hash(REQ)}\n`,
  });
  const [summary] = check(config).chapters;
  assert.deepEqual(summary, { chapter: '10-bausteine', total: 3, tested: 1, review: 1, planned: 1, uncovered: 0 });
});

test('code blocks are not spec', () => {
  const config = project(chapter('```\nDer Titel muss gesetzt sein.\n```'));
  assert.deepEqual(codes(config), []);
});

test('operation markers must name contract operations; uncovered operations warn', () => {
  const contract = { paths: { '/blocks': { post: { operationId: 'createBlock' }, get: { operationId: 'listBlocks' } } } };
  const config = project(
    {
      ...chapter('Anlegen über `createBlock`. <!-- op createBlock -->\n\nLöschen über `deleteBlock`. <!-- op deleteBlock -->'),
      'contract.json': JSON.stringify(contract),
    },
    { contract: { file: 'contract.json', requireAll: true } },
  );
  const findings = check(config).findings.map((f) => `${f.code}:${f.message.match(/"(\w+)"/)?.[1]}`);
  assert.deepEqual(findings.sort(), ['op-uncovered:listBlocks', 'op-unknown:deleteBlock']);
});

test('words on the glossary avoid list warn, also inside sentences but not inside other words', () => {
  const config = project(
    {
      ...chapter('Ein Modul ist hier gemeint.\n\nDie Lehreinheit und das Modulhandbuch sind etwas anderes.'),
      'glossar.md': '| Begriff | Bezeichner | Vermeiden |\n|---|---|---|\n| Baustein | `block` | Modul, Einheit |\n',
    },
    { glossary: 'glossar.md' },
  );
  const findings = check(config).findings;
  assert.deepEqual(findings.map((f) => [f.code, f.line]), [['term-avoided', 3]]);
  assert.match(findings[0].message, /use "Baustein"/);
});

test('a spec without chapters passes', () => {
  const config = project({ 'spec/summary.md': '# Spec\n\nNoch ohne Kapitel.\n' });
  assert.deepEqual(codes(config), []);
});

test('a configured contract or glossary that is missing is an error, not a crash', () => {
  const config = project(chapter(`- ${REQ} <!-- req 11.1 planned -->`), {
    glossary: 'shared/glossar.md',
    contract: { file: 'shared/contract/openapi.json', requireAll: true },
  });
  assert.deepEqual(codes(config), ['config-file-missing', 'config-file-missing']);
});

test('next ID is one above the highest ID of the file', () => {
  const config = project(chapter(`- ${REQ} <!-- req 11.1 planned -->\n- Ein Seminar muss Bausteine haben. <!-- req 11.3 planned -->`));
  assert.equal(nextId(loadSpec(config), 11), '11.4');
  assert.equal(nextId(loadSpec(config), 12), '12.1');
});
