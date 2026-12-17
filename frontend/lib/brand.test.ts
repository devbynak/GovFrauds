import { describe, expect, it } from 'vitest';
import { ACTIVE_BRAND, BRANDS, brand } from './brand';

describe('brand config', () => {
  it('resolves the active brand from a single value', () => {
    expect(brand).toBe(BRANDS[ACTIVE_BRAND]);
  });
  it('never uses an em dash in any brand copy', () => {
    expect(JSON.stringify(BRANDS)).not.toContain('\u2014');
  });
});
