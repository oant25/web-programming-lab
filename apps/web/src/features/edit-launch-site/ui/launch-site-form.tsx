import type { LaunchSite } from '@/entities/launch-site';
import { AdminForm } from '@/shared/ui/admin-form';
import { saveLaunchSite } from '../api/save-launch-site';
import { launchSiteFields } from '../model/fields';

export function LaunchSiteForm({ record }: { record?: LaunchSite }) {
  const initialValues: Record<string, string> = record ? {
    name: record.name,
    location: record.location,
    description: record.description,
  } : {};
  const snapshot = record ? { id: record.id, payload: initialValues } : null;

  return (
    <AdminForm
      saveAction={saveLaunchSite.bind(null, snapshot)}
      fields={launchSiteFields}
      initialValues={initialValues}
      listHref="/admin/launch-sites"
      editing={Boolean(record)}
    />
  );
}
