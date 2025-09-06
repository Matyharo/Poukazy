import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const res = NextResponse.redirect(new URL('/', request.url));
  res.cookies.set('auth', '', { path: '/', expires: new Date(0) });
  return res;
}
