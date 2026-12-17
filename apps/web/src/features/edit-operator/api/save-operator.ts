'use server';

import type { AdminEditSnapshot, AdminFormState } from '@/shared/lib/admin-form';
import { saveAdminForm } from '@/shared/lib/admin-form/index.server';
import { operatorFields } from '../model/fields';

export async function saveOperator(snapshot: AdminEditSnapshot | null, _state: AdminFormState, formData: FormData) {
  return saveAdminForm({
    resource: '/api/operators',
    listHref: '/admin/operators',
    snapshot,
    names: operatorFields.map(({ name }) => name),
    formData,
  });
}
