import Link from "@/components/Link";
import { SECTION } from "@/features/pages/work/content";
import profile from "@/data/profile.json";

const featuredIds = ["scan4discount", "cinemates", "anahata-ai", "vshiftx"];
const featured = featuredIds
  .map((id) => profile.works.find((work) => work.id === id))
  .filter((work) => work && work.visible !== false);

const actionClass = "inline-flex min-h-10 items-center gap-1.5 rounded-sm text-xs font-bold text-[#ff9854] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff9854]";

export default function Work() {
  return (
    <section
      id="work-section"
      aria-labelledby="work-heading"
      className="scroll-mt-20 bg-[radial-gradient(ellipse_at_top_right,#321b10_0%,#121212_42%)] px-5 py-16 sm:px-8 md:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff9854]">{SECTION.label}</p>
          <h2 id="work-heading" className="mt-1 text-4xl font-black leading-none tracking-tighter text-white sm:text-5xl">
            {SECTION.heading}
          </h2>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((work) => {
            const tech = (work.stack ?? work.services.split(",").map((item) => item.trim())).slice(0, 4);

            return (
              <li
                key={work.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#ff8c42]/20 bg-[#191614] shadow-[0_12px_32px_#0004] transition-colors hover:border-[#ff8c42]/55 focus-within:border-[#ff8c42]/55"
              >
                <div className="mx-2.5 mt-2.5 aspect-[2/1] overflow-hidden rounded-xl border border-[#ff8c42]/10 bg-[#271912]">
                  <img
                    src={`/projects/covers/${work.id}.webp`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col px-4 pt-3 pb-1">
                  <h3 className="text-lg font-black leading-tight tracking-tight text-white">{work.title}</h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-white/80">{work.summary}</p>
                  <ul aria-label="Tech stack" className="mt-3 flex flex-wrap gap-1.5">
                    {tech.map((item) => (
                      <li key={item} className="rounded-full border border-[#ff9854]/25 bg-[#ff9854]/5 px-2 py-0.5 text-[11px] font-semibold text-white/90">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 border-t border-white/10">
                    {work.link && (
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit the ${work.title} live site`}
                        className={actionClass}
                      >
                        <span aria-hidden="true">&#8599;</span> Live Site
                      </a>
                    )}
                    <Link
                      href={`/project/${work.id}`}
                      aria-label={`View the ${work.title} case study`}
                      className={actionClass}
                    >
                      <span aria-hidden="true">&#8594;</span> View Case Study
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#ff8c42]/20 pt-6">
          <div>
            <dt className="text-sm text-white/75">APIs built for scan4discount</dt>
            <dd className="text-3xl font-black text-[#ff9854]">200+</dd>
          </div>
          <div>
            <dt className="text-sm text-white/75">Loyalty APIs</dt>
            <dd className="text-3xl font-black text-[#ff9854]">33</dd>
          </div>
          <div>
            <dt className="text-sm text-white/75">Cinemates booking performance improvement</dt>
            <dd className="text-3xl font-black text-[#ff9854]">~35%</dd>
          </div>
        </dl>

        <Link href="/projects" className={`mt-5 ${actionClass}`}>
          View All Projects <span aria-hidden="true">&#8594;</span>
        </Link>
      </div>
    </section>
  );
}
