import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();
  const expectedUser = process.env.ADMIN_USER ?? 'admin';
  const expectedPass = process.env.ADMIN_PASS ?? 'password';
  if (username === expectedUser && password === expectedPass) {
    const res = NextResponse.json({ success: true });
    res.cookies.set('auth', '1', { httpOnly: true, path: '/' });
    return res;
  }
  return NextResponse.json({ success: false }, { status: 401 });
}
