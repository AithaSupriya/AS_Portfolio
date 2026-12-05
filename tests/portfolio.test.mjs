import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const profile = require("../src/data/profile.json");
const { validateContact, escapeHtml } = require("../src/lib/contactMessage.js");
const { adminPasswordMatches } = require("../src/lib/adminPassword.js");

test("portfolio keeps facts from both resumes", () => {
  assert.equal(profile.name, "Aitha Supriya");
  assert.equal(profile.location, "Hyderabad, India");
  assert.equal(profile.phoneDisplay, undefined);
  assert.equal(profile.phoneTel, undefined);
  assert.equal(profile.whatsapp, undefined);
  assert.deepEqual(profile.emails, ["aithasupriya77@gmail.com"]);
  assert.equal(profile.employer, "Visys Cloud Technologies India Pvt. Ltd.");
  assert.equal(profile.employerPeriod, "Oct 2024 \u2013 Oct 2026");
  assert.match(profile.experience[0].role, /^Software Engineer/);
  assert.equal(profile.school, "St. Mary’s Engineering College");
  assert.match(profile.schoolPeriod, /2019/);
  assert.match(profile.education, /B\.Tech/);
  const story = profile.bio.join(" ");
  assert.match(story, /TypeScript/);
  assert.match(story, /AgentCore/);
  assert.match(story, /AWS S3/);
  const byId = Object.fromEntries(profile.works.map((work) => [work.id, work]));
  assert.deepEqual(
    profile.works.map((work) => work.id),
    [
      "scan4discount",
      "cinemates",
      "vshiftx",
      "anahata-ai",
      "decorwithzest",
      "ai4adwala",
      "ai4bazaar",
      "otix",
    ]
  );
  assert.equal(byId["anahata-ai"].link, "https://anahata.ai/");
  assert.equal(byId.ai4bazaar.link, null);
  assert.match(byId.scan4discount.contribution, /200\+ APIs.*33 loyalty APIs/);
  assert.match(byId.cinemates.contribution, /35%/);
  assert.match(byId.ai4bazaar.summary, /automation/i);
  assert.ok(profile.integrations.some((item) => /bedrock/i.test(item)));
  assert.equal(profile.resumeUrl, "/Aitha-Supriya-Resume.pdf");
  assert.equal(byId.cinemates.link, "https://cinemates.in/");
  assert.match(byId.cinemates.description, /adminportal\.cinemates\.in/);
  assert.equal(byId.decorwithzest.link, "https://decorwithzest.com/");
  assert.equal(byId.scan4discount.link, "https://scan4discount.com/");
  assert.match(byId.scan4discount.services, /Android/i);
  assert.equal(byId.ai4adwala.link, "https://www.ai4adwala.com/");
  assert.equal(byId.vshiftx.link, "https://vshiftx.com/");
  assert.equal(byId.otix.link, null);
  assert.match(byId.otix.services, /RBAC/);
  const ids = profile.works.map((work) => work.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const work of profile.works) {
    assert.ok(work.title);
    assert.ok(work.summary && work.description && work.contribution);
    assert.ok(work.features.length >= 3 && work.features.length <= 6);
    assert.doesNotMatch(JSON.stringify(work), /project sheet|LangGraph|OpenAI/i);
    if (work.link !== null) assert.match(work.link, /^https:\/\//);
  }
});

test("contact validation rejects empty, invalid, and oversized input", () => {
  assert.equal(validateContact({}).ok, false);
  assert.equal(validateContact({ name: "A", email: "not-an-email", message: "Hello" }).ok, false);
  assert.equal(validateContact({ name: "A".repeat(81), email: "a@b.co", message: "Hello" }).ok, false);
  const accepted = validateContact({ name: "  Ada  ", email: "ada@example.com", message: "  Hello  " });
  assert.equal(accepted.ok, true);
  assert.deepEqual(accepted.value, { name: "Ada", email: "ada@example.com", message: "Hello" });
  assert.equal(escapeHtml(`<img src=x onerror="alert(1)">`), "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
});

test("admin login stays closed unless a long configured password matches", () => {
  assert.equal(adminPasswordMatches("correct-horse", undefined), false);
  assert.equal(adminPasswordMatches("short", "short"), false);
  assert.equal(adminPasswordMatches("", "correct-horse-battery"), false);
  assert.equal(adminPasswordMatches("wrong-password-value", "correct-horse-battery"), false);
  assert.equal(adminPasswordMatches("correct-horse-battery", "correct-horse-battery"), true);
});

test("tailwind v4 postcss plugin is configured so utility classes compile", () => {
  const postcss = readFileSync(new URL("../postcss.config.mjs", import.meta.url), "utf8");
  const pkg = require("../package.json");
  assert.match(postcss, /"@tailwindcss\/postcss"/);
  assert.ok(pkg.devDependencies["@tailwindcss/postcss"]);
});

test("public pages no longer describe the template author", () => {
  const hero = readFileSync(new URL("../frontend/src/components/Hero.jsx", import.meta.url), "utf8");
  const about = readFileSync(new URL("../frontend/src/features/pages/about/content.js", import.meta.url), "utf8");
  const work = readFileSync(new URL("../frontend/src/components/Work.jsx", import.meta.url), "utf8");
  const projects = readFileSync(new URL("../frontend/src/features/views/projects.jsx", import.meta.url), "utf8");
  assert.doesNotMatch(hero, /Sarang/);
  assert.doesNotMatch(about, /Shopify|Kerala|Sarang/);
  assert.match(work, /profile\.works\.find/);
  assert.match(work, /href="\/projects"/);
  assert.doesNotMatch(projects, /WORKFORCE/);
});

test("contact fields are labeled and the document language is set", () => {
  const layout = readFileSync(new URL("../frontend/index.html", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../frontend/src/components/ContactForm.jsx", import.meta.url), "utf8");
  assert.match(layout, /<html lang="en"/);
  assert.match(contact, /htmlFor="contact-name"/);
  assert.match(contact, /id="contact-name"/);
  assert.match(contact, /htmlFor="contact-email"/);
  assert.match(contact, /htmlFor="contact-reason"/);
});

test("admin routes deny changes unless the configured password check passes", () => {
  const login = readFileSync(new URL("../server/api/admin/login/route.js", import.meta.url), "utf8");
  const works = readFileSync(new URL("../server/api/works/route.js", import.meta.url), "utf8");
  assert.match(login, /adminPasswordMatches\(body\?\.password, process\.env\.ADMIN_PASSWORD\)/);
  assert.match(login, /JWT_SECRET\.length < 32/);
  const guard = works.indexOf("if (!(await isAdmin(request)))");
  const insert = works.indexOf(".insert(");
  assert.ok(guard > -1 && insert > guard);
});
