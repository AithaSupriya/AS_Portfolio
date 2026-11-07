import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import { adminPasswordMatches } from '@/lib/adminPassword';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    return NextResponse.json({ error: 'Admin is not configured' }, { status: 503 });
  }

  if (!adminPasswordMatches(body?.password, process.env.ADMIN_PASSWORD)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const token = await new SignJWT({ admin: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(secret);

  const res = NextResponse.json({ success: true });
  res.cookies.set('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  return res;
}
