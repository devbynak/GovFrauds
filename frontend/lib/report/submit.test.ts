import { describe, expect, it, vi } from 'vitest';
import { emptyDraft } from './draft';
import { buildForm, classify, sendOnce } from './submit';

const draft = { ...emptyDraft, state: 'kerala', office: 'police', category: 'Extortion', text: ' hello world ', officeName: ' Sample ' };

describe('classify', () => {
  it('maps statuses to outcomes', () => {
    expect(classify(201)).toBe('sent');
    expect(classify(204)).toBe('sent');
    expect(classify(429)).toBe('retry');
    expect(classify(503)).toBe('retry');
    expect(classify(null)).toBe('retry');
    expect(classify(400)).toBe('failed');
    expect(classify(413)).toBe('failed');
  });
});

describe('buildForm', () => {
  it('trims text and carries no identity fields', () => {
    const f = buildForm(draft);
    expect(f.get('text')).toBe('hello world');
    expect(f.get('officeName')).toBe('Sample');
    expect([...f.keys()].sort()).toEqual(['category', 'office', 'officeName', 'state', 'text', 'when']);
  });
});

describe('sendOnce', () => {
  it('sends without cookies or referrer and never reads the response body', async () => {
    const json = vi.fn();
    const text = vi.fn();
    const fetchImpl = vi.fn().mockResolvedValue({ status: 201, json, text });
    expect(await sendOnce(draft, fetchImpl as never)).toBe('sent');
    const init = fetchImpl.mock.calls[0][1];
    expect(init).toMatchObject({ method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    expect(json).not.toHaveBeenCalled();
    expect(text).not.toHaveBeenCalled();
  });
  it('treats a network error as retryable', async () => {
    expect(await sendOnce(draft, vi.fn().mockRejectedValue(new TypeError('offline')) as never)).toBe('retry');
  });
});
