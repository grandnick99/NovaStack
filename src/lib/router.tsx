import { useEffect, useState } from "react";

/**
 * Minimal path-based router — just enough for the legal pages
 * (/impressum, /datenschutz) and /fragebogen without pulling in a routing
 * library.
 *
 * The worker (worker/index.ts, SPA_ROUTES) answers these paths with
 * index.html, so a hard refresh on /impressum still loads the app. Unknown
 * paths get public/404.html with status 404 — when adding a page here, add
 * its path to SPA_ROUTES too.
 */

/** Current pathname, kept in sync with browser back/forward + navigate(). */
export function useRoute(): string {
  const [path, setPath] = useState(() =>
    typeof window === "undefined" ? "/" : window.location.pathname,
  );

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return path;
}

/** Client-side navigation to an in-app path. */
export function navigate(to: string): void {
  if (to !== window.location.pathname) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
  window.scrollTo(0, 0);
}
