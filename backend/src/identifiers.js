// Suggests identifiers a reviewer should consider redacting. Suggestions only, never automatic deletion.
const RULES = [
  ['email', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
  ['aadhaar', /\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g],
  ['phone', /(?:\+91[ -]?)?\b[6-9]\d{9}\b/g],
  ['pan', /\b[A-Z]{5}\d{4}[A-Z]\b/g],
  ['vehicle', /\b[A-Z]{2}[ -]?\d{1,2}[ -]?[A-Z]{1,3}[ -]?\d{4}\b/g],
  ['honorific', /\b(?:Mr|Mrs|Ms|Shri|Smt|Dr|Sri)\.?\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?/g],
];

export function detectIdentifiers(text) {
  const hits = [];
  for (const [kind, re] of RULES) {
    for (const m of text.matchAll(re)) hits.push({ kind, start: m.index, end: m.index + m[0].length });
  }
  return hits.sort((a, b) => a.start - b.start);
}
