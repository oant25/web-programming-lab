import Link from 'next/link';
import { headers } from 'next/headers';
import { AdminLayout, AdminNotFound, PublicLayout } from '@/_app';

export default async function NotFound() {
  const requestHeaders = await headers();

  if (requestHeaders.get('x-webspace-not-found-section') === 'admin') {
    return (
      <AdminLayout>
        <AdminNotFound />
      </AdminLayout>
    );
  }

  return (
    <PublicLayout>
      <h1>Страница не найдена</h1>
      <p><Link href="/missions">Вернуться к списку миссий</Link></p>
      <Link href="/">Вернуться на главную</Link>
    </PublicLayout>
  );
}
