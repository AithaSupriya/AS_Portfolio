import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("public document language and contact labels stay present", () => {
  const layout = readFileSync(new URL("../frontend/index.html", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../frontend/src/components/ContactForm.jsx", import.meta.url), "utf8");
  const home = readFileSync(new URL("../frontend/src/components/Contact.jsx", import.meta.url), "utf8");
  const nav = readFileSync(new URL("../frontend/src/components/Navbar.jsx", import.meta.url), "utf8");
  assert.match(layout, /<html lang="en"/);
  for (const id of ["contact-name", "contact-email", "contact-reason"]) {
    assert.match(contact, new RegExp(`htmlFor="${id}"`));
    assert.match(contact, new RegExp(`id="${id}"`));
  }
  assert.match(home, /htmlFor="home-contact-name"/);
  assert.match(nav, /aria-label="Main navigation"/);
  assert.match(nav, /aria-label=\{open \? "Close menu" : "Open menu"\}/);
});
