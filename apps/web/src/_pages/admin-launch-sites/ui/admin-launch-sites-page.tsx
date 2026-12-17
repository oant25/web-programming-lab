import { getLaunchSites } from '@/entities/launch-site/index.server';
import { AdminList } from '@/shared/ui/admin-page';

export async function AdminLaunchSitesPage({ saved }: { saved: boolean }) {
  const result = await getLaunchSites();

  return (
    <AdminList
      href="/admin/launch-sites"
      title="Стартовые площадки"
      createLabel="Добавить площадку"
      emptyMessage="Площадки пока не добавлены."
      rows={result.ok ? result.data.map(({ id, name, location }) => ({ id, name, summary: location })) : null}
      saved={saved}
    />
  );
}
