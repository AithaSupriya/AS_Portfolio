import { createApp } from "../server/app.mjs";

const app = createApp();
const metadataPaths = new Set(["robots.txt", "sitemap.xml", "manifest.webmanifest"]);

export default function handler(request, response) {
  const url = new URL(request.url, "http://localhost");
  const rewritten = url.searchParams.get("_portfolio_route");

  if (url.pathname === "/api/dispatch") {
    if (!rewritten || (!metadataPaths.has(rewritten) && !/^api\/[\w%./-]+$/.test(rewritten))) {
      response.statusCode = 404;
      response.setHeader("Content-Type", "application/json");
      return response.end(JSON.stringify({ error: "Not found" }));
    }
    url.pathname = "/" + rewritten;
  }
  url.searchParams.delete("_portfolio_route");
  request.url = url.pathname + url.search;
  return app(request, response);
}
