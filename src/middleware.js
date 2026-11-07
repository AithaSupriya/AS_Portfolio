import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

/** Short-lived edge cache so coming-soon checks don't block every navigation. */
let comingSoonCache = { enabled: false, expiresAt: 0 };
const COMING_SOON_TTL_MS = 30_000;

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // ── Admin auth ──────────────────────────────────────────────────────────────
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get('admin_token')?.value;
    if (!token) return NextResponse.redirect(new URL('/admin/login', request.url));
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
    } catch {
      const res = NextResponse.redirect(new URL('/admin/login', request.url));
      res.cookies.delete('admin_token');
      return res;
    }
    return NextResponse.next();
  }

  // ── Coming soon gate ─────────────────────────────────────────────────────────
  // Skip: /coming-soon itself, /api/*, /_next/*, static files, and ALL bots/crawlers
  const ua = (request.headers.get('user-agent') || '').toLowerCase();
  const isBot =
    /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baidu|duckduck|facebookexternalhit|twitterbot|linkedinbot|embedly|quora|pinterest|redditbot|applebot|gptbot|chatgpt-user|google-extended|anthropic|claudebot|perplexitybot|bytespider|ccbot|cohere-ai|ia_archiver|semrush|ahrefsbot|dotbot|rogerbot|seznambot|sogou|exabot|petalbot|mj12bot/i.test(ua);

  const skip =
    isBot ||
    pathname === '/coming-soon' ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.');

  if (!skip) {
    // Check bypass cookie first (avoids hitting DB on every request)
    const bypass = request.cookies.get('cs_bypass')?.value;
    const csPass = process.env.COMING_SOON_PASSWORD;
    if (!csPass || bypass !== csPass) {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (supabaseUrl && serviceKey) {
        const now = Date.now();
        if (now < comingSoonCache.expiresAt) {
          if (comingSoonCache.enabled) {
            return NextResponse.redirect(new URL('/coming-soon', request.url));
          }
        } else {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 400);
          try {
            const res = await fetch(
              `${supabaseUrl}/rest/v1/settings?key=eq.coming_soon&select=value`,
              {
                headers: {
                  apikey: serviceKey,
                  Authorization: `Bearer ${serviceKey}`,
                },
                cache: 'no-store',
                signal: controller.signal,
              }
            );
            const [row] = await res.json();
            const enabled = row?.value === true;
            comingSoonCache = { enabled, expiresAt: now + COMING_SOON_TTL_MS };
            if (enabled) {
              return NextResponse.redirect(new URL('/coming-soon', request.url));
            }
          } catch {
            // Fail open and cache "off" briefly so slow Supabase doesn't stall nav
            comingSoonCache = { enabled: false, expiresAt: now + COMING_SOON_TTL_MS };
          } finally {
            clearTimeout(timeout);
          }
        }
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$|.*\\.ico$).*)'],
};
