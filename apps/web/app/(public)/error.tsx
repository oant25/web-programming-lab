'use client';

import { RouteError, type RouteErrorProps } from '@/shared/ui/route-error';

export default function PublicError(props: RouteErrorProps) {
  return <RouteError {...props} homeHref="/" homeLabel="На главную" />;
}
