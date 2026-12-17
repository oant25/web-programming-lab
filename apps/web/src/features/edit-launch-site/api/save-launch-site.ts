'use server';

import type { AdminEditSnapshot, AdminFormState } from '@/shared/lib/admin-form';
import { saveAdminForm } from '@/shared/lib/admin-form/index.server';
import { launchSiteFields } from '../model/fields';

export async function saveLaunchSite(snapshot: AdminEditSnapshot | null, _state: AdminFormState, formData: FormData) {
  return saveAdminForm({
    resource: '/api/launch-sites',
    listHref: '/admin/launch-sites',
    snapshot,
    names: launchSiteFields.map(({ name }) => name),
    formData,
  });
}
