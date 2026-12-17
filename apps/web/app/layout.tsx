import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/_app/globals.scss';

export const metadata: Metadata = {
  title: {
    default: 'Космос',
    template: '%s | Космос',
  },
  description: 'Планеты Солнечной системы и космические запуски.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
