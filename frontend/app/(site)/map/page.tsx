import Link from 'next/link';
import { IndiaMap } from '@/components/site/IndiaMap';
import { PageHeader } from '@/components/site/PageHeader';
import { EmptyState, SampleDataLabel, Table, TBody, Td, Th, THead, Tr } from '@/components/ui';
import { demoData } from '@/lib/config';
import { regions } from '@/lib/geo';
import { regionsWithoutShape } from '@/lib/mapData';
import { countBy, publishedReports } from '@/lib/sample';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/map');

export default function Page() {
  const counts = Object.fromEntries(countBy('stateSlug', (s) => s).map((c) => [c.slug, c.count]));
  if (publishedReports().length === 0) {
    return (
      <>
        <PageHeader title="Map of reports" lead="Published reports by state and union territory." />
        <EmptyState icon="globe" title="No published reports yet" description="The map fills in as reports are reviewed and published." />
      </>
    );
  }
  return (
    <>
      <PageHeader title="Map of reports" lead="Published reports by state and union territory. Darker means more published reports, not more corruption." />
      <IndiaMap counts={counts} sample={demoData} />
      <p className="mx-auto mt-4 max-w-xl text-xs text-muted">
        Map shapes: &quot;Map of India&quot; from the svg-maps project, licensed CC BY 4.0. The outlines are indicative and are not an official depiction of any boundary.
        {regionsWithoutShape.length ? ` ${regionsWithoutShape.map((r) => r.name).join(', ')} has no outline on this map and appears only in the table.` : ''}
      </p>
      <h2 id="table" className="mb-3 mt-10 scroll-mt-20 text-2xl font-semibold">Table of reports by state and union territory</h2>
      <div id="map-table-anchor" className="mb-3 flex flex-wrap items-center gap-3">{demoData ? <SampleDataLabel /> : null}</div>
      <Table caption="Published reports by state and union territory">
        <THead><Tr><Th>State or union territory</Th><Th>Type</Th><Th className="text-right">Published reports</Th></Tr></THead>
        <TBody>
          {regions.map((r) => (
            <Tr key={r.slug}>
              <Th scope="row" className="font-medium"><Link href={`/states/${r.slug}`}>{r.name}</Link></Th>
              <Td className="text-muted">{r.kind === 'state' ? 'State' : 'Union territory'}</Td>
              <Td className="text-right tabular-nums">{counts[r.slug] ?? 0}</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </>
  );
}
