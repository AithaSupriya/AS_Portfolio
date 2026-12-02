import { setCookie } from "../../../auth.js";

export async function POST(request) {
  const { password } = await request.json();
  const correct = process.env.COMING_SOON_PASSWORD;

  if (!correct || password !== correct) {
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }

  const res = Response.json({ ok: true });
  setCookie(res, 'cs_bypass', correct, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: 'lax',
  });
  return res;
}
