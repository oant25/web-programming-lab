import 'server-only';
import { redirect } from 'next/navigation';
import { writeApi } from '@/shared/api/index.server';
import type { AdminEditSnapshot, AdminFormState } from './types';

interface SaveOptions {
  resource: `/api/${string}`;
  listHref: string;
  snapshot: AdminEditSnapshot | null;
  names: readonly string[];
  formData: FormData;
  toPayload?: (values: Record<string, string>) => Record<string, string>;
}

function comparable(value: string | undefined) {
  return value?.trim().replace(/\r\n?/g, '\n');
}

export async function saveAdminForm({ resource, listHref, snapshot, names, formData, toPayload }: SaveOptions): Promise<AdminFormState> {
  const values = Object.fromEntries(names.map((name) => {
    const value = formData.get(name);
    return [name, typeof value === 'string' ? value : ''];
  }));
  const submitted = toPayload ? toPayload(values) : values;
  const payload = snapshot
    ? Object.fromEntries(Object.entries(submitted).filter(([name, value]) => (
      comparable(value) !== comparable(snapshot.payload[name])
    )))
    : submitted;

  if (snapshot && Object.keys(payload).length === 0) {
    redirect(listHref);
  }

  const path = snapshot ? `${resource}/${encodeURIComponent(snapshot.id)}` as const : resource;
  const result = await writeApi(path, snapshot ? 'PATCH' : 'POST', payload);

  if (result.ok) {
    redirect(`${listHref}?saved=1`);
  }

  let error = 'Не удалось сохранить данные. Попробуйте ещё раз.';

  if (result.status === 404) {
    error = 'Запись больше недоступна.';
  } else if (result.status === 400) {
    error = 'Проверьте данные формы.';
  }

  return { values, fieldErrors: result.fieldErrors, error };
}
