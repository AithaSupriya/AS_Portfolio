import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const patterns = [
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----/,
  /sk_live_[0-9A-Za-z]{8,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /SUPABASE_SERVICE_ROLE_KEY\s*=\s*['"][^'"]+['"]/,
];

function filesUnder(dir, found = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist") continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) filesUnder(path, found);
    else if (/\.(js|jsx|mjs|json|txt|md)$/.test(name) && stat.size < 1_500_000) found.push(path);
  }
  return found;
}

test("application source does not contain credential material", () => {
  const hits = [];
  for (const path of ["src", "server", "frontend/src"].flatMap((dir) => filesUnder(dir))) {
    const text = readFileSync(path, "utf8");
    for (const pattern of patterns) {
      if (pattern.test(text)) hits.push(path);
    }
  }
  assert.deepEqual(hits, []);
});

test("contact HTML is escaped before it can be emailed", () => {
  const mail = readFileSync("src/lib/mail.mjs", "utf8");
  const helper = readFileSync("src/lib/contactMessage.js", "utf8");
  assert.match(mail, /escapeHtml\(message\)/);
  assert.match(helper, /&lt;/);
});
