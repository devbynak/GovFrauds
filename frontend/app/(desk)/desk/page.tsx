import { DeskWorkspace } from '@/components/desk/DeskWorkspace';
import { PendingNotice } from '@/components/site/Notice';
import { demoData, reviewTargetDays } from '@/lib/config';
import { deskSample } from '@/lib/desk/sample';

export default function Page() {
  if (!demoData) {
    return (
      <div className="mx-auto max-w-xl pt-10">
        <h1 className="font-serif text-3xl font-semibold">Staff desk</h1>
        <div className="mt-4"><PendingNotice>Sign-in is not available yet. There is nothing to see here without an invitation.</PendingNotice></div>
      </div>
    );
  }
  return <DeskWorkspace initial={deskSample} targetDays={reviewTargetDays} />;
}
