import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";

const api = fileURLToPath(new URL("../server/index.mjs", import.meta.url));
const vite = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
const externalBackend = process.env.PORTFOLIO_API_ORIGIN;
const port = process.env.PORTFOLIO_API_PORT || (externalBackend ? "3001" : await availableApiPort());
const env = { ...process.env, PORTFOLIO_API_ORIGIN: externalBackend || `http://127.0.0.1:${port}` };
const children = [];

function availableApiPort(preferred = 3001) {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", (error) => {
      if (error.code === "EADDRINUSE" && preferred !== 0) {
        resolve(availableApiPort(0));
      } else {
        reject(error);
      }
    });
    probe.listen(preferred, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

function start(executable, args) {
  const child = spawn(process.execPath, [executable, ...args], { env, stdio: "inherit" });
  children.push(child);
  child.on("error", (error) => {
    console.error(error);
    stop(1);
  });
  child.on("exit", (code) => stop(code ?? 1));
}

let stopping = false;
function stop(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exitCode = code;
}

process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));

if (!externalBackend) start(api, [String(port)]);
const viteConfig = fileURLToPath(new URL("../frontend/vite.config.mjs", import.meta.url));
start(vite, ["--config", viteConfig, "--port", "5173"]);
