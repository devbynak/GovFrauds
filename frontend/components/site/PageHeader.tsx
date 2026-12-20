import type { ReactNode } from 'react';

/** Inner page header: a soft full-width band, title on the left and the lead on the right from medium screens. */
export function PageHeader({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="full-bleed -mt-8 mb-10 border-b border-border bg-surface-2 md:-mt-12 md:mb-14">
      <div className="mx-auto grid max-w-container gap-4 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-12 md:px-6 md:py-16">
        <h1 className="font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl">{title}</h1>
        <div>
          {lead ? <p className="text-lg text-muted">{lead}</p> : null}
          {children}
        </div>
      </div>
    </header>
  );
}
