import profile from "@/data/profile.json";
import { siteUrl } from "@/data/profile";

export default function sitemap() {
  const base = siteUrl();
  const staticPages = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/projects`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.7 },
  ];
  const projectPages = profile.works.map((work) => ({
    url: `${base}/project/${work.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...staticPages, ...projectPages];
}
