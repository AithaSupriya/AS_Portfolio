import { getCookie, isAdmin, setCookie } from "./auth.js";

const botPattern = /bot|crawl|spider|slurp|yandex|baidu|duckduck|facebookexternalhit|linkedinbot|embedly|quora|pinterest|chatgpt-user|google-extended/i;
let cachedSetting = { enabled: false, expiresAt: 0 };

async function maintenanceEnabled() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  if (Date.now() < cachedSetting.expiresAt) return cachedSetting.enabled;
  let enabled = false;
  try {
    const response = await fetch(`${url}/rest/v1/settings?key=eq.coming_soon&select=value`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(400),
    });
    if (response.ok) {
      const [row] = await response.json();
      enabled = row?.value === true;
    }
  } catch {
    // Keep the public site available when the settings service is unreachable.
  }
  cachedSetting = { enabled, expiresAt: Date.now() + 30_000 };
  return enabled;
}

export async function checkNavigation(request) {
  const pathname = new URL(request.url).searchParams.get("path")?.toLowerCase();
  if (!pathname?.startsWith("/") || pathname.startsWith("//")) {
    return Response.json({ error: "Invalid path" }, { status: 400 });
  }
  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !(await isAdmin(request))) {
    const response = Response.json({ redirect: "/admin/login" });
    if (getCookie(request, "admin_token")) {
      setCookie(response, "admin_token", "", { path: "/", maxAge: 0, httpOnly: true, sameSite: "strict" });
    }
    return response;
  }
  const bypass = process.env.COMING_SOON_PASSWORD && getCookie(request, "cs_bypass") === process.env.COMING_SOON_PASSWORD;
  const publicPage = !pathname.startsWith("/admin") && !pathname.startsWith("/api")
    && pathname !== "/coming-soon" && !pathname.includes(".");
  if (publicPage && !bypass && !botPattern.test(request.headers.get("user-agent") || "") && await maintenanceEnabled()) {
    return Response.json({ redirect: "/coming-soon" });
  }
  return new Response(null, { status: 204 });
}
