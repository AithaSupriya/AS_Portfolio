import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const localFile = (path) => fileURLToPath(new URL(path, import.meta.url));
const repository = localFile("../");
const backend = process.env.PORTFOLIO_API_ORIGIN || "http://127.0.0.1:3001";
const proxy = Object.fromEntries(
  ["/api", "/robots.txt", "/sitemap.xml", "/manifest.webmanifest"].map((path) => [path, backend])
);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, repository, "PORTFOLIO_");
  return {
    root: localFile("./"),
    envDir: repository,
    publicDir: localFile("../public"),
    build: { outDir: localFile("../dist"), emptyOutDir: true },
    plugins: [react()],
    resolve: {
      alias: {
        "@/components": localFile("./src/components"),
        "@/features": localFile("./src/features"),
        "@/hooks": localFile("./src/hooks"),
        "@/utils": localFile("./src/utils"),
        "@": localFile("../src"),
      },
    },
    define: {
      "process.env.PORTFOLIO_SITE_URL": JSON.stringify(env.PORTFOLIO_SITE_URL || ""),
    },
    server: { proxy, fs: { allow: [repository] } },
    preview: { proxy },
  };
});
