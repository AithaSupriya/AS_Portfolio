import { setCookie } from "../../../auth.js";

export async function POST() {
  const res = Response.json({ success: true });
  setCookie(res, 'admin_token', '', { path: '/', maxAge: 0, httpOnly: true, sameSite: 'strict' });
  return res;
}
