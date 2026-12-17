import { describe, expect, it } from 'vitest';
import { detectIdentifiers, redact, warningsFor } from './identifiers';

const kinds = (t: string) => detectIdentifiers(t).map((h) => h.kind);

describe('detectIdentifiers', () => {
  it('finds Indian mobile numbers in common formats', () => {
    for (const t of ['call 98765 43210 now', '+91 98765-43210', '09876543210', 'phone 9876543210']) expect(kinds(t), t).toContain('phone');
  });
  it('does not flag short numbers or amounts', () => {
    expect(kinds('He asked for 5000 rupees on 12 March')).toEqual([]);
  });
  it('finds email, PAN, Aadhaar-like and vehicle numbers', () => {
    expect(kinds('mail me at sample@example.org')).toEqual(['email']);
    expect(kinds('PAN ABCDE1234F')).toEqual(['pan']);
    expect(kinds('id 2345 6789 0123')).toEqual(['aadhaar']);
    expect(kinds('car KL 07 AB 1234 was parked')).toEqual(['vehicle']);
  });
  it('does not treat a phone number as Aadhaar', () => {
    expect(kinds('9876543210')).toEqual(['phone']);
  });
  it('finds names after honorifics', () => {
    expect(kinds('Shri Ramesh Kumar asked for money')).toEqual(['name']);
    expect(kinds('the clerk asked for money')).toEqual([]);
  });
  it('returns hits in text order with correct offsets', () => {
    const t = 'a sample@example.org b 9876543210';
    const hits = detectIdentifiers(t);
    expect(hits.map((h) => t.slice(h.start, h.end))).toEqual(['sample@example.org', '9876543210']);
  });
});

describe('warningsFor', () => {
  it('gives one friendly line per kind', () => {
    const w = warningsFor('Shri Ramesh 9876543210 and 9123456780');
    expect(w).toHaveLength(2);
    expect(w.every((x) => x.startsWith('This looks like'))).toBe(true);
  });
  it('is empty for clean text', () => expect(warningsFor('A clerk asked for extra payment.')).toEqual([]));
});

describe('redact', () => {
  it('replaces ranges without shifting later ones', () => {
    const t = 'ab 111 cd 222 ef';
    expect(redact(t, [{ start: 3, end: 6 }, { start: 10, end: 13 }])).toBe('ab [REDACTED] cd [REDACTED] ef');
  });
});
