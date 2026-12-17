'use server';

import type { AdminEditSnapshot, AdminFormState } from '@/shared/lib/admin-form';
import { saveAdminForm } from '@/shared/lib/admin-form/index.server';

const localDateTime = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/;

export async function saveLaunch(snapshot: AdminEditSnapshot | null, _state: AdminFormState, formData: FormData) {
  return saveAdminForm({
    resource: '/api/launches',
    listHref: '/admin/missions',
    snapshot,
    names: ['name', 'launchDate', 'status', 'rocket', 'launchSiteId', 'operatorId', 'description'],
    formData,
    toPayload(values) {
      const parts = localDateTime.exec(values.launchDate ?? '');
      const utcDate = parts
        ? `${parts[1]}:${parts[2] ?? '00'}.${(parts[3] ?? '').padEnd(3, '0')}Z`
        : '';

      return { ...values, launchDate: utcDate };
    },
  });
}
