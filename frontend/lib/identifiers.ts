/**
 * Identifier detection. SUGGESTS only: it never blocks, edits or deletes anything.
 * Used live in the report form (to warn the reporter) and in the desk (to help redaction).
 * Patterns are deliberately simple and will have false positives. That is acceptable for a warning.
 */
export type IdentifierKind = 'phone' | 'email' | 'aadhaar' | 'pan' | 'vehicle' | 'name';

export interface IdentifierHit { kind: IdentifierKind; start: number; end: number; text: string }

export const kindLabel: Record<IdentifierKind, string> = {
  phone: 'a phone number',
  email: 'an email address',
  aadhaar: 'an ID number (looks like Aadhaar)',
  pan: 'an ID number (looks like PAN)',
  vehicle: 'a vehicle number',
  name: 'a person\'s name',
};

const patterns: [IdentifierKind, RegExp][] = [
  ['email', /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi],
  ['aadhaar', /(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)/g],
  ['phone', /(?<!\d)(?:\+91[ -]?|0)?[6-9]\d{4}[ -]?\d{5}(?!\d)/g],
  ['pan', /\b[A-Z]{5}\d{4}[A-Z]\b/g],
  ['vehicle', /\b[A-Z]{2}[ -]?\d{1,2}[ -]?[A-Z]{1,3}[ -]?\d{4}\b/g],
  ['name', /\b(?:Mr|Mrs|Ms|Shri|Smt|Sri|Dr|Sh|Mr\.|Mrs\.|Ms\.|Dr\.)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?/g],
];

const overlaps = (a: IdentifierHit, b: IdentifierHit) => a.start < b.end && b.start < a.end;

/** Hits sorted by position, with overlaps resolved in favour of the earlier-listed (more specific) pattern. */
export function detectIdentifiers(text: string): IdentifierHit[] {
  const hits: IdentifierHit[] = [];
  for (const [kind, re] of patterns) {
    for (const m of text.matchAll(re)) {
      const hit = { kind, start: m.index ?? 0, end: (m.index ?? 0) + m[0].length, text: m[0] };
      if (!hits.some((h) => overlaps(h, hit))) hits.push(hit);
    }
  }
  return hits.sort((a, b) => a.start - b.start);
}

/** One short warning per kind found, for the live form message. */
export function warningsFor(text: string): string[] {
  const kinds = [...new Set(detectIdentifiers(text).map((h) => h.kind))];
  return kinds.map((k) => `This looks like ${kindLabel[k]}. Please remove it or describe it without the number or name.`);
}

/** Replace the given hits (or all detected) with a marker. Pure, for the desk preview. */
export function redact(text: string, ranges: { start: number; end: number }[], marker = '[REDACTED]'): string {
  const sorted = [...ranges].sort((a, b) => b.start - a.start);
  let out = text;
  for (const r of sorted) out = out.slice(0, r.start) + marker + out.slice(r.end);
  return out;
}
