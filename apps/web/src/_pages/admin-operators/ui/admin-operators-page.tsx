import { getOperators } from '@/entities/operator/index.server';
import { AdminList } from '@/shared/ui/admin-page';

export async function AdminOperatorsPage({ saved }: { saved: boolean }) {
  const result = await getOperators();

  return (
    <AdminList
      href="/admin/operators"
      title="Операторы запусков"
      createLabel="Добавить оператора"
      emptyMessage="Операторы пока не добавлены."
      rows={result.ok ? result.data.map(({ id, name, country }) => ({ id, name, summary: country })) : null}
      saved={saved}
    />
  );
}
