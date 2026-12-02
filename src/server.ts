
import handler from "@tanstack/react-start/server-entry";

export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext) {
    const url = new URL(request.url);

    const cacheable =
      request.method === "GET" &&
      !url.pathname.startsWith("/api/") &&
      !url.pathname.startsWith("/_serverFn") &&
      !request.headers.get("Cookie")?.includes("__session")

    if (!cacheable) return handler.fetch(request, env, ctx);

    const cache = caches.default;
    const key = new Request(url.toString(), { method: "GET" });

    const cached = await cache.match(key);
    if (cached) return cached;

    let res = await handler.fetch(request, env, ctx);

    if (res.status !== 200 || res.headers.has("Set-Cookie")) return res;

    const toCache = new Response(res.body, res);
    toCache.headers.set(
      "Cache-Control",
      "public, max-age=0, s-maxage=300, stale-while-revalidate=60"
    );
    ctx.waitUntil(cache.put(key, toCache.clone()));
    return toCache;
  },
};
