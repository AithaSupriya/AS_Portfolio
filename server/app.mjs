import express from "express";
import { fileURLToPath } from "node:url";
import { checkNavigation } from "./navigation.js";
import manifest from "./manifest.js";
import robots from "./robots.js";
import sitemap from "./sitemap.js";
import routes from "./routes.mjs";

export function createApp({ serveFrontend = false } = {}) {
  const app = express();
  app.disable("x-powered-by");

  function register(path, handlers) {
    app.all(path, async (req, res) => {
      res.set("Cache-Control", "no-store");
      const handler = handlers[req.method] || (req.method === "HEAD" && handlers.GET);
      if (!handler) {
        res.set("Allow", [...Object.keys(handlers), ...(handlers.GET ? ["HEAD"] : [])].join(", "));
        return res.status(405).json({ error: "Method not allowed" });
      }
      const headers = new Headers(req.headers);
      if (!headers.has("x-real-ip") && req.socket.remoteAddress) {
        headers.set("x-real-ip", req.socket.remoteAddress);
      }
      const request = new Request(new URL(req.originalUrl, "http://localhost"), {
        method: req.method,
        headers,
        body: req.method === "GET" || req.method === "HEAD" ? undefined : req.body,
      });
      const response = await handler(request, { params: req.params });
      for (const [name, value] of response.headers) {
        if (name !== "set-cookie") res.set(name, value);
      }
      const cookies = response.headers.getSetCookie();
      if (cookies.length) res.set("Set-Cookie", cookies);
      res.status(response.status);
      if (!response.body || req.method === "HEAD") return res.end();
      return res.send(Buffer.from(await response.arrayBuffer()));
    });
  }

  const body = (limit) => express.raw({ type: () => true, limit });
  app.use(["/api/upload", "/api/admin/send-email"], body("56mb"));
  app.use("/api", body("1mb"));
  register("/api/navigation", { GET: checkNavigation });

  for (const [path, handlers] of Object.entries(routes)) register(path, handlers);

  const xml = (value) => String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  app.get("/sitemap.xml", (_req, res) => {
    const entries = sitemap().map(({ url, lastModified, changeFrequency, priority }) =>
      `<url><loc>${xml(url)}</loc><lastmod>${lastModified.toISOString()}</lastmod><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`
    );
    res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`);
  });
  app.get("/robots.txt", (_req, res) => {
    const { rules, sitemap: sitemapUrl } = robots();
    const [{ userAgent, allow, disallow }] = rules;
    res.type("text/plain").send([`User-agent: ${userAgent}`, `Allow: ${allow}`, ...disallow.map((path) => `Disallow: ${path}`), `Sitemap: ${sitemapUrl}`, ""].join("\n"));
  });
  app.get("/manifest.webmanifest", (_req, res) => res.type("application/manifest+json").json(manifest()));
  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  if (serveFrontend) {
    const dist = fileURLToPath(new URL("../dist/", import.meta.url));
    app.use(express.static(dist));
    app.get(/.*/, (req, res) => {
      if (!req.accepts("html") || /\.[^/]+$/.test(req.path)) return res.sendStatus(404);
      return res.sendFile("index.html", { root: dist });
    });
  }

  app.use((error, _req, res, _proceed) => {
    if (error.status === 413) return res.status(413).json({ error: "Request too large" });
    if (error instanceof SyntaxError || error.status === 400) {
      return res.status(400).json({ error: "Invalid request" });
    }
    console.error("API request failed:", error.message);
    return res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
