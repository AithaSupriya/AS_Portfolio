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
  if (result?.pathname !== pathname) return null;
  return result.redirect ? <Navigate to={result.redirect} replace /> : <Outlet />;
}
