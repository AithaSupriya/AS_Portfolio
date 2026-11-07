import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const profile = require("../src/data/profile.json");
const { validateContact } = require("../src/lib/contactMessage.js");

test("contact messages move from invalid input to a trimmed message", () => {
  assert.equal(validateContact({}).ok, false);
  assert.equal(validateContact({ name: "A", email: "not-an-email", message: "Hello" }).ok, false);
  const accepted = validateContact({ name: "  Ada  ", email: "ada@example.com", message: "  Hello there  " });
  assert.equal(accepted.ok, true);
  assert.equal(accepted.value.message, "Hello there");
});

test("every portfolio project keeps a title and an explicit link or none", () => {
  const route = readFileSync(new URL("../src/app/api/contact/route.js", import.meta.url), "utf8");
  assert.match(route, /validateContact/);
  assert.match(route, /delivery:\s*['"]mailto['"]/);
  for (const work of profile.works) {
    assert.equal(typeof work.title, "string");
    assert.ok(work.title.length > 1);
    assert.ok(work.link === null || /^https:\/\//.test(work.link));
  }
});
