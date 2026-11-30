import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// The stores take the name and short description from the package manifest, so the listing files in
// store/listing/ and wxt.config.ts must say the same thing.
const read = (path: string): string => readFileSync(new URL(path, import.meta.url), 'utf8');
const config = read('../wxt.config.ts');
const name = read('../../store/listing/name.txt').trim();
const summary = read('../../store/listing/summary.txt').trim();

describe('store listing matches the manifest', () => {
  it('uses the listing name within the stores 75-character limit', () => {
    expect(name.length).toBeLessThanOrEqual(75);
    expect(config).toContain(`name: '${name}',`);
  });

  it('uses the listing summary within the stores 132-character limit', () => {
    expect(summary.length).toBeLessThanOrEqual(132);
    expect(config).toContain(`'${summary}',`);
  });

  it('labels the packages with the version the changelog documents', () => {
    const { version } = JSON.parse(read('../package.json')) as { version: string };
    expect(read('../../CHANGELOG.md')).toContain(`## ${version} (`);
  });
});
