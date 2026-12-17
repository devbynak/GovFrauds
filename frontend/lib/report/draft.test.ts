import { describe, expect, it } from 'vitest';
import { emptyDraft, questions, steps, validate, validateFile, TEXT_MIN } from './draft';

const today = '2026-12-17';
const d = (o: object) => ({ ...emptyDraft, ...o });

describe('validate', () => {
  it('requires state, office and category', () => {
    expect(validate('state', d({}), today)).toBeTruthy();
    expect(validate('state', d({ state: 'kerala' }), today)).toBeNull();
    expect(validate('state', d({ state: 'atlantis' }), today)).toBeTruthy();
    expect(validate('office', d({ office: 'police' }), today)).toBeNull();
    expect(validate('category', d({ category: 'nope' }), today)).toBeTruthy();
  });
  it('requires a minimum amount of text', () => {
    expect(validate('text', d({ text: 'short' }), today)).toBeTruthy();
    expect(validate('text', d({ text: 'x'.repeat(TEXT_MIN) }), today)).toBeNull();
    expect(validate('text', d({ text: 'x'.repeat(4000) }), today)).toBeTruthy();
  });
  it('accepts an empty date but not a future or malformed one', () => {
    expect(validate('when', d({}), today)).toBeNull();
    expect(validate('when', d({ when: '2027-01-01' }), today)).toBeTruthy();
    expect(validate('when', d({ when: '12/05/2026' }), today)).toBeTruthy();
    expect(validate('when', d({ when: '2026-12-01' }), today)).toBeNull();
  });
});

describe('validateFile', () => {
  it('accepts photos only, within limits', () => {
    expect(validateFile({ type: 'image/jpeg', size: 1000 }, 0)).toBeNull();
    expect(validateFile({ type: 'application/pdf', size: 1000 }, 0)).toBeTruthy();
    expect(validateFile({ type: 'image/png', size: 11 * 1024 * 1024 }, 0)).toBeTruthy();
    expect(validateFile({ type: 'image/png', size: 10 }, 4)).toBeTruthy();
  });
});

describe('question structure', () => {
  it('has eight single-question screens across the four steps, in order', () => {
    expect(questions).toHaveLength(8);
    expect(steps).toHaveLength(4);
    const order = questions.map((q) => q.step);
    expect([...order].sort()).toEqual(order);
    expect(new Set(order)).toEqual(new Set([0, 1, 2, 3]));
  });
});
