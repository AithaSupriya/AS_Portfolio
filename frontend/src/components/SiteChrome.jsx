"use client";
import { useEffect } from "react";
import { usePathname } from "@/hooks/navigation";
import Navbar from "./Navbar";
import RoutePrefetcher from "./RoutePrefetcher";
import { clearAllScrollLocks } from "@/lib/scrollLock";

/** Persistent chrome so Navbar does not remount on every route change. */
export default function SiteChrome() {
  const pathname = usePathname();
  const hideNav =
    pathname?.startsWith("/admin") || pathname === "/coming-soon";

  // Never leave body scroll locked after a route change
  useEffect(() => {
    clearAllScrollLocks();
  }, [pathname]);

  return (
    <>
      <RoutePrefetcher />
      {!hideNav && <Navbar />}
    </>
  );
}
