import type { Operator } from '@/entities/operator';
import { AdminForm } from '@/shared/ui/admin-form';
import { saveOperator } from '../api/save-operator';
import { operatorFields } from '../model/fields';

export function OperatorForm({ record }: { record?: Operator }) {
  const initialValues: Record<string, string> = record ? {
    name: record.name,
    country: record.country,
    description: record.description,
  } : {};
  const snapshot = record ? { id: record.id, payload: initialValues } : null;

  return (
    <AdminForm
      saveAction={saveOperator.bind(null, snapshot)}
      fields={operatorFields}
      initialValues={initialValues}
      listHref="/admin/operators"
      editing={Boolean(record)}
    />
  );
}
