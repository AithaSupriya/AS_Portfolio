import { NextResponse } from "next/server";
import profile from "@/data/profile.json";
import { siteUrl } from "@/data/profile";

export async function GET() {
  const base = siteUrl();
  return NextResponse.json({
    name: profile.name,
    title: profile.role,
    location: profile.location,
    employer: profile.employer,
    employment: profile.employerPeriod,
    emails: profile.emails,
    linkedin: profile.linkedin,
    education: {
      degree: profile.education,
      school: profile.school,
      period: profile.schoolPeriod,
    },
    skills: profile.skills,
    integrations: profile.integrations,
    projects: profile.works.map((work) => ({
      name: work.title,
      url: work.link,
      summary: work.summary,
      technologies: work.services,
    })),
    pages: {
      home: `${base}/`,
      about: `${base}/about`,
      projects: `${base}/projects`,
      contact: `${base}/contact`,
    },
  });
}
