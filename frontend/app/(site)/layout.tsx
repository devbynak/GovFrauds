import type { ReactNode } from 'react';
import { Shell } from '@/components/site/Shell';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}
