import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const profile = require("../src/data/profile.json");

const syntaxFiles = [
  "src/lib/contactMessage.js",
  "src/lib/adminPassword.js",
  "src/data/profile.mjs",
  "src/lib/siteMetadata.js",
  "scripts/quality-static.mjs",
];

for (const file of syntaxFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status || 1);
}

if (!Array.isArray(profile.works) || profile.works.length !== 9) {
  console.error("profile.works must list exactly 9 featured projects");
  process.exit(1);
}

const ids = new Set();
for (const work of profile.works) {
  if (!work.id || ids.has(work.id)) {
    console.error("duplicate or empty project id", work.id);
    process.exit(1);
  }
  ids.add(work.id);
  if (!work.title || !work.summary || !work.description || !work.category) {
    console.error("incomplete project", work.id);
    process.exit(1);
  }
  if (work.link !== null && !/^https:\/\//.test(work.link)) {
    console.error("project link must be null or https", work.id, work.link);
    process.exit(1);
  }
}

if (!ids.has("ai4bazaar") || !ids.has("vshiftx") || !ids.has("cinemates") || !ids.has("anahata-ai")) {
  console.error("required projects are missing");
  process.exit(1);
}

console.log(`static analysis ok: ${profile.works.length} projects`);
