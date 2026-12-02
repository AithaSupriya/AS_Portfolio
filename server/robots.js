import { siteUrl } from "../src/data/profile.mjs";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin", "/coming-soon"],
      },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
