import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { adminPasswordMatches } = require("../src/lib/adminPassword.js");

test("unconfigured and short admin passwords never match", () => {
  assert.equal(adminPasswordMatches("correct-horse", undefined), false);
  assert.equal(adminPasswordMatches("short", "short"), false);
  assert.equal(adminPasswordMatches("", "correct-horse-battery"), false);
  assert.equal(adminPasswordMatches("wrong-password-value", "correct-horse-battery"), false);
  assert.equal(adminPasswordMatches("correct-horse-battery", "correct-horse-battery"), true);
});

test("login and project writes stay behind the admin checks", () => {
  const login = readFileSync(new URL("../server/api/admin/login/route.js", import.meta.url), "utf8");
  const works = readFileSync(new URL("../server/api/works/route.js", import.meta.url), "utf8");
  assert.match(login, /adminPasswordMatches\(body\?\.password, process\.env\.ADMIN_PASSWORD\)/);
  assert.match(login, /status: 503/);
  const guard = works.indexOf("if (!(await isAdmin(request)))");
  const insert = works.indexOf(".insert(");
  assert.ok(guard > -1 && insert > guard, "project insert must follow the admin check");
});
