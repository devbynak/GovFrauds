import type { Metadata } from 'next';
import { Styleguide } from './Styleguide';

export const metadata: Metadata = {
  title: 'Design system',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Styleguide />;
}
