import profile from "@/data/profile.json";

export const SECTION = {
  label: "Selected Work",
  heading: "Projects.",
};

export const FALLBACK_PROJECTS = profile.works.map((work) => ({
  id: work.id,
  category: work.category,
  title: work.title,
  description: work.summary,
  tech: work.services,
  link: work.link,
  review: null,
}));
