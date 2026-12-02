import { fileURLToPath } from "node:url";

for (const filename of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(fileURLToPath(new URL(`../${filename}`, import.meta.url)));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const production = process.argv.includes("--production");
if (production) process.env.NODE_ENV = "production";
const { createApp } = await import("./app.mjs");
const app = createApp({ serveFrontend: production });

const host = process.env.PORTFOLIO_HOST || "127.0.0.1";
const portArg = process.argv.slice(2).find((argument) => argument !== "--production");
const port = Number(portArg || process.env.PORT || (production ? 5173 : 3001));
app.listen(port, host, () => console.log(`Portfolio server listening at http://${host}:${port}`));
