import { PageHeader } from '@/components/site/PageHeader';
import { PendingNotice } from '@/components/site/Notice';

export default function Page() {
  return (
    <>
      <PageHeader title="Staff desk" lead="For invited moderators only." />
      <PendingNotice>Sign-in is not available yet. There is nothing to see here without an invitation.</PendingNotice>
    </>
  );
}
