import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const readDoc = (name: string) => readFileSync(resolve(process.cwd(), '..', name), 'utf8');

const docs = [
  { name: 'DESIGN.md', body: readDoc('DESIGN.md') },
  { name: 'PRODUCT.md', body: readDoc('PRODUCT.md') },
];

describe('design and product documentation', () => {
  it.each(docs)('$name describes the shipped white glass direction', ({ body }) => {
    expect(body).toContain('Glass Ledger');
    expect(body).toContain('#F5F5F7');
    expect(body).toContain('#0071E3');
    expect(body).toContain('backdrop-filter');
  });

  it.each(docs)('$name has no stale dark editorial commitments', ({ body }) => {
    expect(body).not.toContain('#19191B');
    expect(body).not.toContain('#F15A24');
    expect(body).not.toContain('dark is the primary');
    expect(body).not.toContain("Don't introduce gradients, glass, blur");
  });
});
