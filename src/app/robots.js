import { siteUrl } from "@/data/profile";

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
