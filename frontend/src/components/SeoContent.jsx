import profile from "@/data/profile.json";

export default function SeoContent() {
  return (
    <div className="sr-only" itemScope itemType="https://schema.org/Person">
      <h1 itemProp="name">{profile.name} — {profile.role}</h1>
      <p itemProp="description">
        {profile.summary}
      </p>
      <p itemProp="jobTitle">{profile.role}</p>
      <p itemProp="email">{profile.emails.join(", ")}</p>
      <p itemProp="address">{profile.location}</p>

      <section aria-label="Experience">
        <h2>Experience</h2>
        {profile.experience.filter((entry) => entry.kind !== "education").map((entry) => (
          <p key={entry.role}>{entry.role}. {entry.period}.</p>
        ))}
      </section>

      <section aria-label="Projects">
        <h2>Projects</h2>
        {profile.works.map((work) => (
          <article key={work.id}>
            <h3>{work.title}</h3>
            <p>{work.description}</p>
            <p>{work.services}</p>
            <p>{work.link}</p>
          </article>
        ))}
      </section>

      <section aria-label="Skills">
        <h2>Technical skills</h2>
        <p itemProp="knowsAbout">{[...profile.skills, ...profile.integrations].join(", ")}</p>
      </section>

      <section aria-label="Education">
        <h2>Education</h2>
        <p>{profile.education}, {profile.school}, {profile.schoolPeriod}.</p>
      </section>

      <section aria-label="Contact">
        <h2>Contact</h2>
        <p>
          {profile.location}. Email {profile.emails[0]}. LinkedIn {profile.linkedin}. GitHub {profile.github}.
        </p>
      </section>
    </div>
  );
}
