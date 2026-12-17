import { notFound } from 'next/navigation';
import { getOperator } from '@/entities/operator/index.server';
import { OperatorForm } from '@/features/edit-operator';
import { AdminEditor } from '@/shared/ui/admin-page';
import { CatalogError } from '@/shared/ui/catalog-state';

export async function AdminOperatorEditor({ id }: { id?: string }) {
  const record = id ? await getOperator(id) : null;

  if (record && !record.ok && record.status === 404) {
    notFound();
  }

  return (
    <AdminEditor href="/admin/operators" title={id ? 'Редактировать оператора' : 'Добавить оператора'}>
      {record && !record.ok ? <CatalogError /> : <OperatorForm record={record?.data} />}
    </AdminEditor>
  );
}
