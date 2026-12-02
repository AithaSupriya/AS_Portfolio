"use client";
import { useEffect } from "react";
import { useRouter } from "@/hooks/navigation";

const ROUTES = ["/about", "/projects", "/contact"];

/** Warm main portfolio routes ASAP so About/Contact clicks feel instant. */
export default function RoutePrefetcher() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      ROUTES.forEach((href) => {
        try {
          router.prefetch(href);
        } catch {
          /* ignore */
        }
      });
    };
    // Prefetch after first paint, then again shortly for cold chunks
    const t0 = requestAnimationFrame(warm);
    const t1 = setTimeout(warm, 1200);
    return () => {
      cancelled = true;
      cancelAnimationFrame(t0);
      clearTimeout(t1);
    };
  }, [router]);

  return null;
}
