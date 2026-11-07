import profile from "@/data/profile.json";
import { siteUrl } from "@/data/profile";

const description =
  "Bhargavi Karre is a software developer in Hyderabad with 2 years of experience building production web applications in React.js, Node.js, Express.js, and PostgreSQL. Work includes multi-tenant portals, Razorpay payments, AWS S3, workforce attendance, healthcare workflows, and theater booking.";

export function buildMetadata() {
  const base = siteUrl();
  return {
    metadataBase: new URL(base),
    title: {
      default: "Bhargavi Karre — Software Developer",
      template: "%s — Bhargavi Karre",
    },
    description,
    keywords: [
      "Bhargavi Karre",
      "Software Developer",
      "Full Stack Developer",
      "React.js Developer",
      "Node.js Developer",
      "Express.js",
      "PostgreSQL",
      "Hyderabad",
      "VShiftX",
      "Cinemates",
      "scan4discount",
      "Letter.io",
      "Ai4Adwala",
      "Ai4bazaar",
      "OpenAI",
    ],
    authors: [{ name: profile.name, url: base }],
    creator: profile.name,
    publisher: profile.name,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: base,
      siteName: "Bhargavi Karre — Software Developer",
      title: "Bhargavi Karre — Software Developer",
      description,
      images: [{ url: "/photo/bhargavi-about.jpg", width: 768, height: 1024, alt: "Bhargavi Karre" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Bhargavi Karre — Software Developer",
      description,
      images: ["/photo/bhargavi-about.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: "/photo/favicon.png", type: "image/png" }],
      apple: "/photo/favicon.png",
      shortcut: "/photo/favicon.png",
    },
    manifest: "/manifest.json",
    alternates: { canonical: base },
    category: "portfolio",
  };
}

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
        sameAs: [profile.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: "Bhargavi Karre — Software Developer",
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
