import { PageHeader } from '@/components/site/PageHeader';
import { EmptyState } from '@/components/ui';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/resolutions');

/** There are no resolutions to show and none are invented, even as samples. */
export default function Page() {
  return (
    <>
      <PageHeader title="Resolutions" lead="Cases where an office changed or an authority acted, with before and after and a link to a public source." />
      <EmptyState
        icon="check"
        title="No resolutions recorded yet"
        description="A resolution is added only when there is a public source we can link to. Until then this page stays empty rather than showing made-up examples."
      />
    </>
  );
}
