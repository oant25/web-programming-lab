export async function requestApi(path: `/api/${string}`, options: RequestInit = {}) {
  const origin = process.env.API_URL?.trim() || 'http://127.0.0.1:4000';

  return fetch(new URL(path, origin), {
    ...options,
    cache: 'no-store',
    signal: AbortSignal.timeout(5_000),
  });
}
