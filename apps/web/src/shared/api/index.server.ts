import 'server-only';
import { connection } from 'next/server';
import { requestApi } from './request';

type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number };
type WriteResult = { ok: true } | { ok: false; status: number; fieldErrors: Record<string, string> };

export async function readApi<T>(path: `/api/${string}`): Promise<ApiResult<T>> {
  await connection();

  try {
    const response = await requestApi(path);

    if (!response.ok) {
      return { ok: false, status: response.status };
    }

    return { ok: true, data: (await response.json()) as T };
  } catch (error) {
    console.error(`Could not read ${path} from the catalog API`, error);
    return { ok: false, status: 503 };
  }
}

export async function writeApi(
  path: `/api/${string}`,
  method: 'POST' | 'PATCH',
  data: object,
): Promise<WriteResult> {
  try {
    const response = await requestApi(path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const payload: unknown = await response.json().catch(() => null);

    if (response.ok) {
      return { ok: true };
    }

    const errors = payload && typeof payload === 'object' && 'fieldErrors' in payload
      ? payload.fieldErrors
      : null;
    const fieldErrors = errors && typeof errors === 'object'
      ? Object.fromEntries(Object.entries(errors).filter(([, message]) => typeof message === 'string'))
      : {};

    return { ok: false, status: response.status, fieldErrors };
  } catch (error) {
    console.error(`Could not ${method} ${path} on the catalog API`, error);
    return { ok: false, status: 503, fieldErrors: {} };
  }
}
