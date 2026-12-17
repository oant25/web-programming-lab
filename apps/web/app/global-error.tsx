'use client';

import '@/_app/globals.scss';
import { RouteError, type RouteErrorProps } from '@/shared/ui/route-error';

export default function GlobalError(props: RouteErrorProps) {
  return (
    <html lang="ru">
      <body style={{ padding: '3rem 1.25rem' }}>
        <title>Ошибка | Космос</title>
        <RouteError {...props} homeHref="/" homeLabel="На главную" />
      </body>
    </html>
  );
}
