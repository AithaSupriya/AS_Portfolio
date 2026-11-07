import profile from "@/data/profile.json";

export default function SeoContent() {
  return (
    <div className="sr-only" itemScope itemType="https://schema.org/Person">
      <h1 itemProp="name">{profile.name} — {profile.role}</h1>
      <p itemProp="description">
        {profile.name} is a software developer in Hyderabad with 2 years of experience building production web applications using React.js, Node.js, Express.js, TypeScript, and PostgreSQL. She works at {profile.employer} across requirement analysis, development, testing, deployment, and production support for workforce SaaS, healthcare, and booking products.
      </p>
      <p itemProp="jobTitle">{profile.role}</p>
      <p itemProp="email">{profile.emails.join(", ")}</p>
      <p itemProp="address">{profile.location}</p>

      <section aria-label="Experience">
        <h2>Experience</h2>
        <p>
          Software Developer at {profile.employer}, {profile.location}, {profile.employerPeriod}, full-time. Responsibilities include React.js user interfaces, Node.js and Express.js REST APIs, PostgreSQL, multi-tenant authentication, role-based access, schema-based tenant isolation, Razorpay payments and webhooks, AWS S3 file storage, QA support, database indexing, query tuning, and production issue resolution.
        </p>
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
          {profile.location}. Email {profile.emails[0]} and {profile.emails[1]}. LinkedIn {profile.linkedin}.
        </p>
      </section>
    </div>
  );
}
