import { notFound } from 'next/navigation';
import { getLaunchSite } from '@/entities/launch-site/index.server';
import { LaunchSiteForm } from '@/features/edit-launch-site';
import { AdminEditor } from '@/shared/ui/admin-page';
import { CatalogError } from '@/shared/ui/catalog-state';

export async function AdminLaunchSiteEditor({ id }: { id?: string }) {
  const record = id ? await getLaunchSite(id) : null;

  if (record && !record.ok && record.status === 404) {
    notFound();
  }

  return (
    <AdminEditor href="/admin/launch-sites" title={id ? 'Редактировать площадку' : 'Добавить площадку'}>
      {record && !record.ok ? <CatalogError /> : <LaunchSiteForm record={record?.data} />}
    </AdminEditor>
  );
}
