import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const username = process.env.PREVIEW_USERNAME;
  const password = process.env.PREVIEW_PASSWORD;
  const hostname = request.nextUrl.hostname;
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const noIndex = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'private, no-store' };

  if (!username || !password) {
    if (loopback && process.env.NODE_ENV === 'development' && !username && !password) return NextResponse.next();
    return new NextResponse('Private design preview. Access is unavailable.', { status: 503, headers: noIndex });
  }

  const expected = Buffer.from('Basic ' + Buffer.from(username + ':' + password).toString('base64'));
  const actual = Buffer.from(request.headers.get('authorization') ?? '');
  if (actual.length === expected.length && timingSafeEqual(actual, expected)) {
    return NextResponse.next({ headers: noIndex });
  }
  return new NextResponse('Private design preview.', {
    status: 401,
    headers: { ...noIndex, 'WWW-Authenticate': 'Basic realm="Words by Sade Preview", charset="UTF-8"' },
  });
}
