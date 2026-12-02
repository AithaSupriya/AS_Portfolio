import { parseCookie, stringifySetCookie } from "cookie";
import { jwtVerify } from "jose";

export function getCookie(request, name) {
  return parseCookie(request.headers.get("cookie") || "")[name];
}

export function setCookie(response, name, value, options) {
  response.headers.append("Set-Cookie", stringifySetCookie({ name, value, ...options }));
}

export async function isAdmin(request) {
  const token = getCookie(request, "admin_token");
  const secret = process.env.JWT_SECRET;
  if (!token || !secret || secret.length < 32) return false;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      algorithms: ["HS256"],
    });
    return payload.admin === true;
  } catch {
    return false;
  }
}
