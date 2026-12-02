import profile from "@/data/profile.json";
import { siteUrl } from "@/data/profile";

const description = profile.summary;

export function buildJsonLd() {
  const base = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${base}/#person`,
        name: profile.name,
        url: base,
        email: profile.emails[0],
        jobTitle: profile.role,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profile.school,
        },
        worksFor: {
          "@type": "Organization",
          name: profile.employer,
        },
        description,
        knowsAbout: [...profile.skills, ...profile.integrations],
        sameAs: [profile.linkedin, profile.github],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: "Aitha Supriya — Full Stack Developer",
        description,
        publisher: { "@id": `${base}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: "Selected projects",
        itemListElement: profile.works.map((work, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: work.title,
          url: work.link,
          description: work.summary,
        })),
      },
    ],
  };
}
