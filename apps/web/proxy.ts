import { NextResponse, type NextRequest } from 'next/server';
import { requestApi } from '@/shared/api/request';

export async function proxy(request: NextRequest) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next();
  }

  const [, section, resourceOrId, editorId] = request.nextUrl.pathname.split('/');
  const backoffice = section === 'admin';
  const resource = backoffice && resourceOrId !== 'missions' ? resourceOrId : 'launches';
  const id = backoffice ? editorId : resourceOrId;
  const response = await requestApi(`/api/${resource}/${id}`, { method: 'HEAD' }).catch(() => null);

  if (response?.status === 404) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-webspace-not-found-section', backoffice ? 'admin' : 'public');
    return NextResponse.rewrite(new URL('/404', request.url), {
      request: { headers: requestHeaders },
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/missions/:id',
    '/admin/missions/:id/edit',
    '/admin/launch-sites/:id/edit',
    '/admin/operators/:id/edit',
  ],
};
