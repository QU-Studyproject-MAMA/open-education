// Splits Markdown into blocks and reads the spec markers inside them.
// A block is a paragraph, a list item, a table row, a heading or a blockquote.
// Requirement markers belong to the block they stand in.

import { createHash } from 'node:crypto';

export type BlockKind = 'paragraph' | 'item' | 'row' | 'heading' | 'quote';

export interface Block {
  line: number; // 1-based line of the block's first line
  kind: BlockKind;
  raw: string;
}

export type Flag = 'planned' | 'review';

export type Marker =
  | { kind: 'req'; id: string; flag: Flag | null }
  | { kind: 'none' }
  | { kind: 'op'; op: string }
  | { kind: 'invalid'; text: string };

const FENCE = /^\s*(```|~~~)/;
const HEADING = /^\s{0,3}#{1,6}\s/;
const ROW = /^\s*\|/;
const QUOTE = /^\s{0,3}>/;
const ITEM = /^\s*([-*+]|\d+[.)])\s+/;

/** German modal verbs that make a sentence an obligation or a permission. */
export const OBLIGATION = /(?<![\p{L}\p{N}])(muss|müssen|darf|dürfen)(?![\p{L}\p{N}])/iu;

export function parseBlocks(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.split(/\r?\n/);
  let current: Block | null = null;
  let inFence = false;

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const start = (kind: BlockKind): Block => {
      if (current) blocks.push(current);
      return { line: index + 1, kind, raw: line };
    };

    if (FENCE.test(line)) {
      if (current) blocks.push(current);
      current = null;
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    if (line.trim() === '') {
      if (current) blocks.push(current);
      current = null;
    } else if (HEADING.test(line)) {
      blocks.push(start('heading'));
      current = null;
    } else if (ROW.test(line)) {
      const separator = /^[\s|:-]+$/.test(line) && line.includes('-');
      if (separator) {
        if (current) blocks.push(current);
      } else {
        blocks.push(start('row'));
      }
      current = null;
    } else if (QUOTE.test(line)) {
      if (current && current.kind === 'quote') current.raw += '\n' + line;
      else current = start('quote');
    } else if (ITEM.test(line)) {
      current = start('item');
    } else if (current && current.kind !== 'quote') {
      current.raw += '\n' + line;
    } else {
      current = start('paragraph');
    }
  }
  if (current) blocks.push(current);
  return blocks;
}

export function parseMarkers(raw: string): Marker[] {
  const markers: Marker[] = [];
  for (const match of raw.matchAll(/<!--([\s\S]*?)-->/g)) {
    const body = match[1].trim().replace(/\s+/g, ' ');
    let m: RegExpMatchArray | null;
    if ((m = body.match(/^req (\d+\.\d+)(?: (planned|review))?$/))) {
      markers.push({ kind: 'req', id: m[1], flag: (m[2] as Flag | undefined) ?? null });
    } else if (body === 'req none') {
      markers.push({ kind: 'none' });
    } else if ((m = body.match(/^op ([A-Za-z][\w.-]*)$/))) {
      markers.push({ kind: 'op', op: m[1] });
    } else if (/^(req|op)\b/.test(body)) {
      markers.push({ kind: 'invalid', text: match[0] });
    }
  }
  return markers;
}

/**
 * The wording a test citation is pinned to: the block without markers, list or quote
 * prefixes and formatting characters, Unicode-normalised, whitespace collapsed.
 * A change in formatting or flags leaves it unchanged; a change in wording does not.
 */
export function requirementText(raw: string): string {
  return raw
    .normalize('NFC')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .split('\n')
    .map((line) => line.replace(QUOTE, '').replace(ITEM, ''))
    .join(' ')
    .replace(/[*`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hashOf(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 8);
}
