import profile from "./profile.json" with { type: "json" };

export default profile;

export function siteUrl() {
  const configured = process.env.PORTFOLIO_SITE_URL;
  if (typeof configured === "string" && /^https?:\/\//.test(configured)) {
    return configured.replace(/\/$/, "");
  }
  return "http://localhost:5173";
}

export function findWork(id) {
  return profile.works.find((work) => work.id === id) || null;
}

export function contactMailto({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio note from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${profile.emails[0]}?subject=${subject}&body=${body}`;
}
