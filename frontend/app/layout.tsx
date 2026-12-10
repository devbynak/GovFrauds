import type { ReactNode } from 'react';

export const metadata = {
  title: 'GovFrauds',
  description: 'Scaffold. Brand and design system arrive in Phase A.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
