import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const readDoc = (name: string) => readFileSync(resolve(process.cwd(), '..', name), 'utf8');

const docs = [
  { name: 'DESIGN.md', body: readDoc('DESIGN.md') },
  { name: 'PRODUCT.md', body: readDoc('PRODUCT.md') },
];

describe('design and product documentation', () => {
  it.each(docs)('$name describes the shipped compact glass direction', ({ body }) => {
    expect(body).toContain('Compact Glass');
    expect(body).toContain('#F5F5F7');
    expect(body).toContain('#0071E3');
    expect(body).toContain('backdrop-filter');
  });

  it.each(docs)('$name has no stale classical commitments', ({ body }) => {
    expect(body).not.toContain('Classical Ledger');
    expect(body).not.toContain('#F3EFE7');
    expect(body).not.toContain('#8A3B24');
    expect(body).not.toContain('Newsreader');
  });
});
