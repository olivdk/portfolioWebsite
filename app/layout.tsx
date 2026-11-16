import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/inter';
import './site.css';

export const metadata: Metadata = {
  title: 'Oliver van der Kouwe — Editorial Photography',
  description: 'Editorial photography by Oliver van der Kouwe.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
