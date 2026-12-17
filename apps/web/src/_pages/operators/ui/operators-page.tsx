import { getOperators } from '@/entities/operator/index.server';
import { CatalogError } from '@/shared/ui/catalog-state';
import { DirectoryList } from '@/shared/ui/directory-list';

export async function OperatorsPage() {
  const result = await getOperators();

  return (
    <>
      <h1>Операторы запусков</h1>
      {result.ok ? (
        <DirectoryList
          entries={result.data.map(({ id, name, country, description }) => ({
            id,
            name,
            subtitle: country,
            description,
          }))}
          emptyMessage="Операторы пока не добавлены."
        />
      ) : (
        <CatalogError />
      )}
    </>
  );
}
