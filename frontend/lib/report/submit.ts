import { apiUrl } from '../config';
import type { ReportDraft } from './draft';

export type SendOutcome = 'sent' | 'retry' | 'failed';

/**
 * Decides what a response means. A 2xx is success, and its body is deliberately never read:
 * the server returns no id and no receipt (CLAUDE.md rule 3). Network trouble and 5xx or 429
 * are worth retrying. Other 4xx will not improve by retrying.
 */
export function classify(status: number | null): SendOutcome {
  if (status === null) return 'retry';
  if (status >= 200 && status < 300) return 'sent';
  if (status === 429 || status >= 500) return 'retry';
  return 'failed';
}

export function buildForm(d: ReportDraft): FormData {
  const f = new FormData();
  f.set('state', d.state ?? '');
  f.set('office', d.office);
  f.set('officeName', d.officeName.trim());
  f.set('category', d.category);
  f.set('text', d.text.trim());
  f.set('when', d.when);
  d.files.forEach((file, i) => f.append('files', file.blob, `evidence-${i + 1}`));
  return f;
}

/** One send attempt. No cookies, no referrer, no caching, and no identifying headers added by us. */
export async function sendOnce(d: ReportDraft, fetchImpl: typeof fetch = fetch): Promise<SendOutcome> {
  try {
    const res = await fetchImpl(`${apiUrl}/api/reports`, {
      method: 'POST', body: buildForm(d), credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: false,
    });
    return classify(res.status);
  } catch {
    return classify(null);
  }
}
