'use client';

import { RouteError, type RouteErrorProps } from '@/shared/ui/route-error';

export default function AdminError(props: RouteErrorProps) {
  return <RouteError {...props} homeHref="/admin" homeLabel="К записям бэкофиса" />;
}
