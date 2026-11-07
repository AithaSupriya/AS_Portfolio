import Link from "next/link";
import {
  HEADING,
  BIO,
  RESUME_URL,
  TECH,
  CREATIVE,
  EXPERIENCE,
  SKILL_CHIP_SM,
  SKILL_CHIP_MD,
  experiencePeriodClass,
  experienceRoleClass,
} from "@/app/about/content";
import profile from "@/data/profile.json";
import AboutPortrait from "@/components/AboutPortrait";

const renderParsedText = (text) => {
  if (!text) return "";
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <span key={index} className="font-serif italic text-white/90">
          {part}
        </span>
      );
    }
    return part;
  });
};

/** Server Component — lighter /about navigation (no client GSAP). */
export default function AboutPage() {
  return (
    <section className="about-page relative w-full min-h-dvh bg-[#121212] overflow-x-hidden">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-12 pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(240px,300px)_1fr] gap-10 lg:gap-14 items-start">
          <AboutPortrait
            className="w-full max-w-[300px] aspect-[3/4] mx-auto lg:mx-0 lg:sticky lg:top-28"
            priority
          />

          <div className="min-w-0">
            <h1
              className="font-black tracking-tighter leading-[0.9] mb-6 md:mb-8"
              style={{ fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
            >
              <span className="block text-white">{HEADING.line1}</span>
              <span className="block text-white">{HEADING.line2}</span>
              <span className="block ghost">{HEADING.line3}</span>
            </h1>

            <div className="space-y-4 text-[13px] md:text-sm text-white/55 font-light leading-relaxed mb-8">
              {BIO.map((text, i) => (
                <p key={i}>{renderParsedText(text)}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#ff6b1a]/30 text-[#ff6b1a] text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-[#ff6b1a] hover:text-black transition-colors duration-300"
              >
                View Resume
              </a>
              <a
                href={profile.resumeAltUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 text-white/45 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors duration-300"
              >
                {profile.resumeAltLabel}
              </a>
              <Link
                href="/contact"
                prefetch
                className="inline-flex items-center px-5 py-2.5 bg-[#ff6b1a] text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-[#ff8c42] transition-colors duration-300"
              >
                Contact
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">
                  Tech I Work With
                </p>
                <div className="flex gap-2 flex-wrap md:hidden">
                  {TECH.map((s) => (
                    <span key={s.name} className={SKILL_CHIP_SM}>
                      <s.icon className="w-3 h-3 shrink-0 drop-shadow-sm" style={{ color: s.color }} aria-hidden />
                      {s.name}
                    </span>
                  ))}
                </div>
                <div className="hidden md:flex gap-2 flex-wrap">
                  {TECH.map((s) => (
                    <span key={s.name} className={SKILL_CHIP_MD}>
                      <s.icon className="w-3 h-3 shrink-0 drop-shadow-sm" style={{ color: s.color }} aria-hidden />
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">
                  Integrations
                </p>
                <div className="flex gap-2 flex-wrap">
                  {CREATIVE.map((s) => (
                    <span key={s.name} className={`${SKILL_CHIP_MD} max-md:!text-[8px] max-md:!px-3 max-md:!py-1.5`}>
                      <s.icon className="w-3.5 h-3.5 shrink-0 drop-shadow-sm" style={{ color: s.color }} aria-hidden />
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2 xl:col-span-1">
                <p className="text-[10px] tracking-[0.4em] uppercase mb-4 text-[#ff6b1a]/80 font-medium">
                  Experience
                </p>
                <div className="flex flex-col gap-3">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.role} className="border-l-2 border-[#ff6b1a]/30 pl-4 py-0.5">
                      <p className={experienceRoleClass(exp, "md")}>{exp.role}</p>
                      <p className={experiencePeriodClass(exp, "md")}>{exp.period}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
