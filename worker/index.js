// Cloudflare Worker in front of the static site.
// Only /ingest/* reaches this code (see run_worker_first in wrangler.jsonc); everything else is served
// straight from ./dist. /ingest is a first-party reverse proxy for PostHog, so ad blockers that block
// *.posthog.com don't hide visitors and session recordings from analytics.
const API_HOST = "us.i.posthog.com";
const ASSET_HOST = "us-assets.i.posthog.com";
const PREFIX = "/ingest";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(PREFIX + "/") && url.pathname !== PREFIX) {
      return env.ASSETS.fetch(request);
    }
    const path = url.pathname.slice(PREFIX.length) || "/";
    const upstreamHost = path.startsWith("/static/") ? ASSET_HOST : API_HOST;
    const upstream = new URL(`https://${upstreamHost}${path}${url.search}`);

    if (upstreamHost === ASSET_HOST) {
      // SDK scripts (recorder, surveys, ...): cache at the edge.
      const cache = caches.default;
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(upstream, { headers: { "User-Agent": request.headers.get("User-Agent") ?? "" } });
      if (response.ok) ctx.waitUntil(cache.put(request, response.clone()));
      return response;
    }

    const headers = new Headers(request.headers);
    headers.delete("cookie");
    // Keep the visitor's IP so PostHog's GeoIP works through the proxy.
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) headers.set("X-Forwarded-For", ip);
    return fetch(new Request(upstream, { method: request.method, headers, body: request.body, redirect: "manual" }));
  },
};
