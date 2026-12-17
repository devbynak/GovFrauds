import Link from 'next/link';
import { Shell } from '@/components/site/Shell';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export default function NotFound() {
  return (
    <Shell>
      <EmptyState
        icon="search"
        title="We could not find that page"
        description="The link may be old or mistyped. Nothing you did caused this, and nothing about you was recorded."
        action={<Link href="/" className={buttonClasses('primary')}>Go to the home page</Link>}
      />
    </Shell>
  );
}
