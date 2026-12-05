import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { checkNavigation } from "../services/navigation.js";
import { normalizePath } from "../utils/normalizePath.js";

export default function RouteGate() {
  const { pathname } = useLocation();
  const [result, setResult] = useState(null);
  const normalizedPath = normalizePath(pathname);
  const protectedRoute = normalizedPath.startsWith("/admin") && normalizedPath !== "/admin/login";

  useEffect(() => {
    const controller = new AbortController();
    checkNavigation(normalizedPath, controller.signal)
      .then((redirect) => setResult({ pathname, redirect }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ pathname, redirect: protectedRoute ? "/admin/login" : null });
        }
      });
    return () => controller.abort();
  }, [normalizedPath, pathname, protectedRoute]);

  if (normalizedPath === "/coming-soon" || normalizedPath === "/admin/login") return <Outlet />;

  // Public pages render immediately instead of waiting on the navigation
  // check (which could hold first paint for up to its 1.5s timeout and show
  // a blank "Loading page…" screen). If the check later returns a redirect
  // (e.g. maintenance mode), it is applied as soon as it resolves.
  if (!protectedRoute) {
    if (result?.pathname === pathname && result.redirect) {
      return <Navigate to={result.redirect} replace />;
    }
    return <Outlet />;
  }

  if (result?.pathname !== pathname) return <p role="status" className="px-6 pt-28 text-white/75">Loading page…</p>;
  return result.redirect ? <Navigate to={result.redirect} replace /> : <Outlet />;
}
