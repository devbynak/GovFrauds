import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Bare frame for charts embedded on other sites. No header, no menu, nothing to click away to by accident. */
export default function EmbedLayout({ children }: { children: ReactNode }) {
  return <div className="p-3">{children}</div>;
}
