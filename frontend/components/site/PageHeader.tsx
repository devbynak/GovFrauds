import type { ReactNode } from 'react';

export function PageHeader({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-8 max-w-3xl md:mb-12">
      <h1 className="font-serif text-4xl font-semibold text-ink md:text-5xl">{title}</h1>
      {lead ? <p className="mt-4 text-lg text-muted">{lead}</p> : null}
      {children}
    </header>
  );
}
