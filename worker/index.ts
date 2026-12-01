/**
 * Worker entry point for the novastack Cloudflare Workers (Static Assets)
 * project. wrangler.toml sets `run_worker_first = true`, so this runs for
 * every request, static files included, and:
 *
 *   1. redirects http → https and www → the bare domain,
 *   2. dispatches the API routes,
 *   3. answers the client-side router's pages with index.html and passes
 *      everything else to the static-asset layer, which returns the file or
 *      public/404.html with status 404,
 *   4. adds security headers to every response.
 *
 * The API route logic lives in ../functions/api/*.ts, written against the
 * Cloudflare Pages Functions signature. This project deploys as a Workers
 * project (not Pages), so those files are never auto-routed by Cloudflare;
 * they're imported and dispatched manually below.
 */
import { onRequestPost as handleBooking } from "../functions/api/booking";
import { onRequestPost as handleConsentLog } from "../functions/api/consent-log";
import { onRequestPost as handleFragebogen } from "../functions/api/fragebogen";
import { onRequestGet as handleLeadwerkPending } from "../functions/api/leadwerk-pending";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  BREVO_API_KEY: string;
  BOOKING_TO?: string;
  FRAGEBOGEN_TO?: string;
  SENDER_EMAIL?: string;
  QUESTIONNAIRE_URL?: string;
  LEADWERK_API_KEY?: string;
  CONSENT_LOG?: {
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
  LEADWERK_QUEUE?: {
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
    list(options?: { prefix?: string; limit?: number }): Promise<{ keys: { name: string }[] }>;
    get(key: string): Promise<string | null>;
  };
}

const CANONICAL_HOST = "novastackstudio.de";

/**
 * Paths the client-side router renders (see src/App.tsx). Keep in sync: a page
 * added there but missing here answers with the 404 page.
 */
const SPA_ROUTES = new Set(["/", "/impressum", "/datenschutz", "/fragebogen"]);

/**
 * Google Analytics loads only after consent (src/lib/analytics.ts). Hosts as
 * listed in Google's CSP guide for GA4, including the Google Signals endpoints.
 */
const GA_HOSTS = [
  "https://*.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.g.doubleclick.net",
  "https://*.google.com",
  "https://*.google.de",
].join(" ");

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://*.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'", // public/404.html carries its own <style>
  `img-src 'self' data: ${GA_HOSTS}`,
  "font-src 'self'",
  `connect-src 'self' ${GA_HOSTS}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS: Record<string, string> = {
  // One year, bare domain only: subdomains aren't committed to HTTPS by this.
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};

/** The same response with the security headers set (fetched responses have immutable headers). */
function withSecurityHeaders(response: Response): Response {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    secured.headers.set(name, value);
  }
  return secured;
}

/**
 * Sends http:// and www. requests to https://novastackstudio.de in one hop.
 * Only for the production hostnames, so `wrangler dev` on localhost and
 * *.workers.dev previews keep working.
 */
function canonicalRedirect(request: Request, url: URL): Response | null {
  const isProductionHost =
    url.hostname === CANONICAL_HOST || url.hostname === `www.${CANONICAL_HOST}`;
  if (!isProductionHost) return null;
  if (url.protocol === "https:" && url.hostname === CANONICAL_HOST) return null;

  const target = new URL(url);
  target.protocol = "https:";
  target.hostname = CANONICAL_HOST;
  target.port = "";
  // 301 for page loads; 308 keeps the method and body, so form POSTs survive.
  const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
  return Response.redirect(target.toString(), status);
}

/**
 * How a GET or HEAD request outside the API is answered:
 *   "page"        index.html with status 200; the client-side router renders it
 *   "asset"       the static-asset layer: the file from dist/ if it exists,
 *                 otherwise public/404.html with status 404
 *   { redirect }  301 to that path; the query string (utm_* etc.) is kept
 */
type PathDecision = "page" | "asset" | { redirect: string };

function decidePath(pathname: string): PathDecision {
  // TODO(Nick): your call, 5–10 lines. Right now only exact page paths are
  // pages and everything else goes to the asset layer, so a near-miss URL
  // gets the 404 page. Decide which near-misses deserve a redirect instead:
  //   • trailing slash    "/impressum/"  → { redirect: "/impressum" }, or 404?
  //   • capital letters   "/Impressum"   → { redirect: "/impressum" }, or 404?
  //   • old section URLs  "/leistungen"  → { redirect: "/#leistungen" }, or 404?
  // A redirect rescues mistyped or outdated links and passes their Google
  // signals on to the real page; a 404 keeps exactly one valid URL per page.
  // Careful: asset names contain capitals (/assets/index-CcVvEDnu.js), so only
  // normalize paths that would match a page, never files.
  return SPA_ROUTES.has(pathname) ? "page" : "asset";
}

async function route(request: Request, env: Env, url: URL): Promise<Response> {
  const { pathname } = url;
  const { method } = request;

  if (pathname === "/api/booking" && method === "POST") return handleBooking({ request, env });
  if (pathname === "/api/fragebogen" && method === "POST") return handleFragebogen({ request, env });
  if (pathname === "/api/leadwerk/pending" && method === "GET") return handleLeadwerkPending({ request, env });
  if (pathname === "/api/consent-log" && method === "POST") return handleConsentLog({ request, env });

  if (method === "GET" || method === "HEAD") {
    const decision = decidePath(pathname);
    if (decision === "page") {
      const indexUrl = new URL("/", url).toString();
      return env.ASSETS.fetch(new Request(indexUrl, { method, headers: request.headers }));
    }
    if (typeof decision === "object") {
      const target = new URL(decision.redirect, url);
      if (!target.search) target.search = url.search;
      return Response.redirect(target.toString(), 301);
    }
  }

  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const response = canonicalRedirect(request, url) ?? (await route(request, env, url));
    return withSecurityHeaders(response);
  },
};
