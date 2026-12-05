"use client";
import { useParams } from "@/hooks/navigation";
import Link from "@/components/Link";
import PageShell from "@/components/PageShell";
import profile from "@/data/profile.json";

function safeUrl(url) {
  if (!url) return url;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export default function ProjectPage() {
  const { id } = useParams();
  const project = profile.works.find((work) => work.id === id);
  const notFound = !project;

  // Parse tech/services into array safely
  const servicesData = project?.stack ?? project?.services ?? project?.tech;
  let services = [];
  if (Array.isArray(servicesData)) {
    services = servicesData;
  } else if (typeof servicesData === "string") {
    services = servicesData.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
  }

  // Parse gallery safely
  let gallery = [];
  if (project?.gallery) {
    if (Array.isArray(project.gallery)) {
      gallery = project.gallery;
    } else if (typeof project.gallery === "string") {
      try {
        gallery = JSON.parse(project.gallery);
      } catch (e) {
        console.error("Failed to parse gallery:", e);
      }
    }
  }

  return (
    <PageShell>
      <div className="min-h-screen bg-[#121212] text-white antialiased">

        {notFound && (
          <div className="flex flex-col items-center justify-center min-h-screen gap-6">
            <p className="text-white/20 text-sm tracking-widest uppercase">Project not found</p>
            <Link href="/projects" className="text-[#ff6b1a] text-[11px] tracking-[0.4em] uppercase hover:opacity-70 transition-opacity">
              Back to projects
            </Link>
          </div>
        )}

        {project && (
          <>
            {/* ── HERO ── */}
            <div className="relative w-full min-h-[26rem] md:min-h-[32rem] flex items-end overflow-hidden">
              {project.image_url || project.mobile_image_url ? (
                (project.image_url?.includes('.mp4') || project.image_url?.includes('.webm') || project.image_url?.includes('.mov')) ? (
                  <video src={project.image_url} className="absolute inset-0 w-full h-full object-cover" muted loop playsInline autoPlay />
                ) : (
                  <picture>
                    {project.mobile_image_url && <source media="(max-width: 767px)" srcSet={project.mobile_image_url} />}
                    <img
                      src={project.image_url || project.mobile_image_url}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </picture>
                )
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#121212]" />
              )}
              {/* Dark overlay — stronger toward the bottom-left so the title
                  and summary stay readable over bright site screenshots */}
              <div className="absolute inset-0 bg-black/45" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/45 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

              {/* Hero text */}
              <div className="relative w-full px-6 md:px-16 pt-28 pb-10 md:pb-14">
                <div className="proj-hero-text opacity-100 [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]">
                  {project.category && (
                    <span className="inline-block text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase font-medium mb-3 border border-[#ff6b1a]/30 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  )}
                  <h1
                    className="font-black tracking-tighter leading-[0.88] text-white"
                    style={{ fontSize: "clamp(2.2rem, 6vw, 5rem)" }}
                  >
                    {project.title}
                  </h1>
                  {project.summary && (
                    <p className="mt-5 max-w-2xl text-white/85 text-base md:text-lg font-light leading-relaxed">
                      {project.summary}
                    </p>
                  )}
                  {(project.client || project.year) && (
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-white/70 text-sm">
                      {project.client && (
                        <span className="flex items-center gap-2">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M2.5 12c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                          {project.client}
                        </span>
                      )}
                      {project.year && (
                        <span className="flex items-center gap-2">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="2.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 5.5h11M4.5 1v3M9.5 1v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                          {project.year}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                {project.link && (
                  <a
                    href={safeUrl(project.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-5 inline-flex items-center gap-2 rounded-xl bg-[#ff6b1a] px-5 py-3 text-xs font-bold text-black transition-colors hover:bg-[#ff8c42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60"
                  >
                    Visit public site
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            {/* ── BODY ── */}
            <div className="proj-body opacity-100 px-6 md:px-16 py-16 md:py-20 max-w-7xl mx-auto text-white">
              <div className="grid md:grid-cols-[1fr_280px] gap-12 md:gap-20">

                {/* LEFT — case study + gallery */}
                <div>
                  {project.problem && (
                    <section className="mb-12 rounded-2xl border border-[#ff6b1a]/25 bg-[#ff6b1a]/[0.04] p-6 md:p-8" aria-labelledby="problem-heading">
                      <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase font-medium mb-3">Case Study</p>
                      <h2 id="problem-heading" className="font-black text-xl text-white mb-4 tracking-tight">The Problem</h2>
                      <p className="text-white/85 text-base md:text-lg font-light leading-relaxed">
                        {project.problem}
                      </p>
                    </section>
                  )}

                  {project.description && project.description.trim() !== project.problem?.trim() && (
                    <>
                      <h2 className="font-black text-xl text-white mb-5 tracking-tight">Project Overview</h2>
                      <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-12">
                        {project.description}
                      </p>
                    </>
                  )}

                  {project.contribution && (
                    <section className="mb-10">
                      <h2 className="font-black text-xl mb-3">What I Built</h2>
                      <p className="leading-relaxed text-white/80">{project.contribution}</p>
                    </section>
                  )}

                  {project.features?.length > 0 && (
                    <section className="mb-10">
                      <h2 className="font-black text-xl mb-3">Key Features</h2>
                      <ul className="list-disc space-y-2 pl-5 leading-relaxed text-white/80 marker:text-[#ff6b1a]">
                        {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                    </section>
                  )}

                  {project.challenges?.length > 0 && (
                    <section className="mb-12" aria-labelledby="challenges-heading">
                      <h2 id="challenges-heading" className="font-black text-xl text-white mb-5 tracking-tight">
                        Challenges &amp; How I Solved Them
                      </h2>
                      <ul className="grid gap-3">
                        {project.challenges.map(({ title, detail }) => (
                          <li key={title} className="rounded-2xl border border-[#ff6b1a]/25 bg-[#ff6b1a]/[0.04] p-5 md:p-6">
                            <h3 className="font-bold text-[#ff8c42]">{title}</h3>
                            <p className="mt-2 text-sm md:text-base leading-relaxed text-white/80">{detail}</p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.engineering?.length > 0 && (
                    <section className="mb-12" aria-labelledby="engineering-heading">
                      <h2 id="engineering-heading" className="font-black text-xl text-white mb-5 tracking-tight">
                        Engineering Decisions
                      </h2>
                      <ul className="grid gap-3">
                        {project.engineering.map(({ title, detail }) => (
                          <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
                            <h3 className="font-bold text-white">{title}</h3>
                            <p className="mt-2 text-sm md:text-base leading-relaxed text-white/80">{detail}</p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.outcome && (
                    <section className="mb-12" aria-labelledby="outcome-heading">
                      <h2 id="outcome-heading" className="font-black text-xl text-white mb-5 tracking-tight">
                        Outcome &amp; Results
                      </h2>
                      {project.outcome.stats?.length > 0 && (
                        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                          {project.outcome.stats.map(({ value, label }) => (
                            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                              <dd className="font-black text-2xl md:text-3xl text-[#ff6b1a] tracking-tight">{value}</dd>
                              <dt className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/60">{label}</dt>
                            </div>
                          ))}
                        </dl>
                      )}
                      {project.outcome.text && (
                        <p className="leading-relaxed text-white/80">{project.outcome.text}</p>
                      )}
                    </section>
                  )}

                  {project.review && (
                    <blockquote className="border-l-2 border-[#ff6b1a]/40 pl-6 mb-12">
                      <p className="text-white/75 italic text-base leading-relaxed font-serif">"{project.review}"</p>
                    </blockquote>
                  )}
                  {/* Responsive Previews */}
                  {(project.desktop_view_url || project.phone_view_url) && (
                    <div className="mb-12">
                      <h2 className="font-black text-xl text-white mb-6 tracking-tight">Previews</h2>
                      <div className="flex flex-col gap-6">
                        {project.desktop_view_url && (
                          <div className="w-full rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <img src={project.desktop_view_url} alt="Desktop Preview" className="w-full object-cover" />
                          </div>
                        )}
                        {project.phone_view_url && (
                          <div className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden bg-white/5 border border-white/10">
                            <img src={project.phone_view_url} alt="Phone Preview" className="w-full object-cover" />
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Gallery */}
                  {gallery && gallery.length > 0 && (
                    <div>
                      <h2 className="font-black text-xl text-white mb-6 tracking-tight">Gallery</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {gallery.map((url, i) => (
                          <div key={i} className="aspect-video rounded-xl overflow-hidden bg-white/5">
                            {url.includes('.mp4') || url.includes('.webm') || url.includes('.mov') ? (
                              <video
                                src={url}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                muted loop playsInline autoPlay
                              />
                            ) : (
                              <img
                                src={url}
                                alt={`${project.title} ${i + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-zoom-in"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT — project details sidebar */}
                <div className="md:pt-1">
                  <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 md:sticky md:top-28 flex flex-col gap-6">
                    <h2 className="font-bold text-white text-base tracking-tight">Project Details</h2>

                    {project.client && (
                      <div>
                        <p className="text-[9px] text-white/50 tracking-[0.4em] uppercase mb-1.5">Organization</p>
                        <p className="text-white text-sm font-medium">{project.client}</p>
                      </div>
                    )}

                    {project.role && (
                      <div>
                        <p className="text-[9px] text-white/50 tracking-[0.4em] uppercase mb-1.5">My Role</p>
                        <p className="text-white text-sm font-medium">{project.role}</p>
                      </div>
                    )}

                    {project.year && (
                      <div>
                        <p className="text-[9px] text-white/50 tracking-[0.4em] uppercase mb-1.5">Year</p>
                        <p className="text-white text-sm font-medium">{project.year}</p>
                      </div>
                    )}

                    {project.category && (
                      <div>
                        <p className="text-[9px] text-white/50 tracking-[0.4em] uppercase mb-1.5">Category</p>
                        <p className="text-white/85 text-sm">{project.category}</p>
                      </div>
                    )}

                    {services.length > 0 && (
                      <div>
                        <p className="text-[9px] text-white/50 tracking-[0.4em] uppercase mb-2">Tech Stack</p>
                        <ul className="flex flex-wrap gap-2">
                          {services.map((s) => (
                            <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-white/85 text-sm">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  </div>
                </div>

              </div>
            </div>

            {/* ── CTA ── */}
            <div className="border-t border-white/5 py-24 px-6 md:px-16 text-center">
              <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-5 font-medium">Contact</p>
              <h2 className="font-black tracking-tighter leading-[0.9] mb-8 text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                Building something<br />
                <span className="ghost-orange italic font-serif">that has to ship?</span>
              </h2>
              <p className="text-white/60 text-sm font-light mb-10 max-w-md mx-auto leading-relaxed">
                React.js, Node.js, PostgreSQL, payments, and production support.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#ff6b1a] text-black font-black px-8 py-4 rounded-full text-[11px] uppercase tracking-[0.25em] hover:bg-[#ff8c42] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
              >
                Get In Touch
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </Link>
            </div>
          </>
        )}

      </div>
    </PageShell>
  );
}
