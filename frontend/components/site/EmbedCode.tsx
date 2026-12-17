'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

/** Copyable iframe snippet for newsrooms. The embed always shows its own source and sample label. */
export function EmbedCode({ src, title }: { src: string; title: string }) {
  const code = `<iframe src="${src}" title="${title}" width="100%" height="520" style="border:0" loading="lazy" referrerpolicy="no-referrer"></iframe>`;
  const [copied, setCopied] = useState(false);
  return (
    <details className="mt-3">
      <summary className="inline-flex min-h-tap cursor-pointer items-center text-sm font-semibold text-accent">Embed this chart</summary>
      <label className="mt-2 block text-sm font-semibold" htmlFor={`embed-${title}`}>Copy this code into your page</label>
      <textarea id={`embed-${title}`} readOnly rows={3} value={code} className="mt-1 w-full rounded-md border border-border-strong bg-surface-2 p-2 font-mono text-xs" onFocus={(e) => e.currentTarget.select()} />
      <Button variant="secondary" className="mt-2" onClick={async () => { await navigator.clipboard?.writeText(code); setCopied(true); }}>{copied ? 'Copied' : 'Copy code'}</Button>
      <span role="status" className="sr-only">{copied ? 'Code copied' : ''}</span>
    </details>
  );
}
