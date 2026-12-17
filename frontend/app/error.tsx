'use client';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <EmptyState
      icon="alert"
      title="Something went wrong on our side"
      description="Please try again. If it keeps happening, wait a little and come back. Nothing you typed was saved or sent."
      action={<Button onClick={reset}>Try again</Button>}
    />
  );
}
