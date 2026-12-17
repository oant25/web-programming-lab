import { getLaunchSites } from '@/entities/launch-site/index.server';
import { CatalogError } from '@/shared/ui/catalog-state';
import { DirectoryList } from '@/shared/ui/directory-list';

export async function LaunchSitesPage() {
  const result = await getLaunchSites();

  return (
    <>
      <h1>Стартовые площадки</h1>
      {result.ok ? (
        <DirectoryList
          entries={result.data.map(({ id, name, location, description }) => ({
            id,
            name,
            subtitle: location,
            description,
          }))}
          emptyMessage="Площадки пока не добавлены."
        />
      ) : (
        <CatalogError />
      )}
    </>
  );
}
