import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLaunch } from '@/entities/launch/index.server';
import { getLaunchSites } from '@/entities/launch-site/index.server';
import { getOperators } from '@/entities/operator/index.server';
import { LaunchForm } from '@/features/edit-launch';
import { AdminEditor } from '@/shared/ui/admin-page';
import { CatalogError } from '@/shared/ui/catalog-state';

export async function AdminMissionEditor({ id }: { id?: string }) {
  const [record, sites, operators] = await Promise.all([
    id ? getLaunch(id) : null,
    getLaunchSites(),
    getOperators(),
  ]);

  if (record && !record.ok && record.status === 404) {
    notFound();
  }

  const title = id ? 'Редактировать миссию' : 'Добавить миссию';

  return (
    <AdminEditor href="/admin/missions" title={title}>
      {!sites.ok || !operators.ok || (record && !record.ok) ? (
        <CatalogError />
      ) : sites.data.length && operators.data.length ? (
        <LaunchForm record={record?.data} sites={sites.data} operators={operators.data} />
      ) : (
        <>
          <p>Для миссии нужны стартовая площадка и оператор.</p>
          <ul>
            {sites.data.length === 0 && <li><Link href="/admin/launch-sites/new">Добавить площадку</Link></li>}
            {operators.data.length === 0 && <li><Link href="/admin/operators/new">Добавить оператора</Link></li>}
          </ul>
        </>
      )}
    </AdminEditor>
  );
}
