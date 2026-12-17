import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { EmptyState, SampleDataLabel, Table, TBody, Td, Th, THead, Tr } from '@/components/ui';
import { demoData } from '@/lib/config';
import { regions } from '@/lib/geo';
import { countBy, publishedReports } from '@/lib/sample';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/map');

export default function Page() {
  const counts = new Map(countBy('stateSlug', (s) => s).map((c) => [c.slug, c.count]));
  const none = publishedReports().length === 0;
  return (
    <>
      <PageHeader title="Map of reports" lead="Published reports by state and union territory." />
      {none ? (
        <EmptyState icon="globe" title="No published reports yet" description="The map fills in as reports are reviewed and published." />
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-3">{demoData ? <SampleDataLabel /> : null}<p className="text-sm text-muted">The interactive map is built in Phase C. This table is its accessible alternative and stays.</p></div>
          <Table caption="Published reports by state and union territory">
            <THead><Tr><Th>State or union territory</Th><Th>Type</Th><Th className="text-right">Published reports</Th></Tr></THead>
            <TBody>
              {regions.map((r) => (
                <Tr key={r.slug}>
                  <Th scope="row" className="font-medium"><Link href={`/states/${r.slug}`}>{r.name}</Link></Th>
                  <Td className="text-muted">{r.kind === 'state' ? 'State' : 'Union territory'}</Td>
                  <Td className="text-right tabular-nums">{counts.get(r.slug) ?? 0}</Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        </>
      )}
    </>
  );
}
