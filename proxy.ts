import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const username = process.env.PREVIEW_USERNAME;
  const password = process.env.PREVIEW_PASSWORD;
  const hostname = request.nextUrl.hostname;
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const noIndex = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'private, no-store' };
  // Static media stays private (auth below still applies) but may be cached by the browser,
  // so images are not re-downloaded and re-decoded on every visit or scroll.
  const path = request.nextUrl.pathname;
  const cacheable = path.startsWith('/images/') || path.startsWith('/_next/static/');
  const okHeaders = cacheable
    ? { 'X-Robots-Tag': noIndex['X-Robots-Tag'], 'Cache-Control': path.startsWith('/_next/static/') ? 'private, max-age=31536000, immutable' : 'private, max-age=86400, stale-while-revalidate=604800' }
    : noIndex;

  if (!username || !password) {
    if (loopback && process.env.NODE_ENV === 'development' && !username && !password) return NextResponse.next();
    return new NextResponse('Private design preview. Access is unavailable.', { status: 503, headers: noIndex });
  }

  const expected = Buffer.from('Basic ' + Buffer.from(username + ':' + password).toString('base64'));
  const actual = Buffer.from(request.headers.get('authorization') ?? '');
  if (actual.length === expected.length && timingSafeEqual(actual, expected)) {
    return NextResponse.next({ headers: okHeaders });
  }
  return new NextResponse('Private design preview.', {
    status: 401,
    headers: { ...noIndex, 'WWW-Authenticate': 'Basic realm="Words by Sade Preview", charset="UTF-8"' },
  });
}
