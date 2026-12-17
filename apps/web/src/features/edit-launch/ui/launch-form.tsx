import { launchStatusLabels, type Launch } from '@/entities/launch';
import type { LaunchSite } from '@/entities/launch-site';
import type { Operator } from '@/entities/operator';
import { AdminForm, type AdminFormField } from '@/shared/ui/admin-form';
import { saveLaunch } from '../api/save-launch';

interface LaunchFormProps {
  record?: Launch;
  sites: readonly LaunchSite[];
  operators: readonly Operator[];
}

export function LaunchForm({ record, sites, operators }: LaunchFormProps) {
  const fields: AdminFormField[] = [
    { name: 'name', label: 'Название', kind: 'text', maxLength: 120 },
    { name: 'launchDate', label: 'Дата и время (UTC)', kind: 'datetime-local' },
    {
      name: 'status',
      label: 'Статус',
      kind: 'select',
      options: Object.entries(launchStatusLabels).map(([value, label]) => ({ value, label })),
    },
    { name: 'rocket', label: 'Ракета', kind: 'text', maxLength: 120 },
    {
      name: 'launchSiteId',
      label: 'Стартовая площадка',
      kind: 'select',
      options: sites.map(({ id, name }) => ({ value: id, label: name })),
    },
    {
      name: 'operatorId',
      label: 'Оператор',
      kind: 'select',
      options: operators.map(({ id, name }) => ({ value: id, label: name })),
    },
    { name: 'description', label: 'Описание', kind: 'textarea', maxLength: 3000 },
  ];
  const initialValues: Record<string, string> = record ? {
    name: record.name,
    launchDate: record.launchDate.replace(/Z$/, ''),
    status: record.status,
    rocket: record.rocket,
    launchSiteId: record.launchSiteId,
    operatorId: record.operatorId,
    description: record.description,
  } : {};
  const snapshot = record ? {
    id: record.id,
    payload: { ...initialValues, launchDate: record.launchDate },
  } : null;

  return (
    <AdminForm
      saveAction={saveLaunch.bind(null, snapshot)}
      fields={fields}
      initialValues={initialValues}
      listHref="/admin/missions"
      editing={Boolean(record)}
    />
  );
}
