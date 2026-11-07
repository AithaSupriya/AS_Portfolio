import { SECTION } from "@/app/contact/content";
import profile from "@/data/profile.json";
import ContactForm from "@/components/ContactForm";

/** Server-rendered contact page — no GSAP / WebGL on navigate. */
export default function ContactPage() {
  return (
    <section className="contact-page relative min-h-screen flex flex-col justify-center px-6 md:px-20 pt-24 md:pt-20 pb-16 md:pb-24 overflow-hidden">
      {/* CSS atmosphere instead of OGL GradientBlinds */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(255,107,26,0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(255,107,26,0.08), transparent 50%), #121212",
        }}
      />
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.07]"
        aria-hidden
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.04) 12px, rgba(255,255,255,0.04) 13px)",
        }}
      />

      <p className="relative z-10 text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-8 md:mb-12 font-semibold">
        {SECTION.label}
      </p>

      <div className="md:hidden mb-8 relative z-10">
        <h1
          className="font-black tracking-tighter leading-[0.88]"
          style={{ fontSize: "clamp(2.8rem, 12vw, 4rem)" }}
        >
          <span className="block text-white">Let&apos;s build</span>
          <span className="block text-white">something</span>
          <span className="block ghost-orange">cool.</span>
        </h1>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-0 w-full max-w-7xl min-h-[65vh]">
        <div className="w-full md:w-[42%] pr-0 md:pr-12">
          <ContactForm />
        </div>

        <div className="hidden md:block w-px self-stretch bg-white/10 mx-8" />

        <div className="flex w-full md:w-[58%] pl-0 md:pl-6 mt-16 md:mt-0 flex-col justify-end text-right">
          <h1
            className="font-black tracking-tighter leading-[0.88]"
            style={{ fontSize: "clamp(2.6rem, 5.5vw, 6.5rem)" }}
          >
            <span className="block text-white">Let&apos;s talk</span>
            <span className="block text-white">about the</span>
            <span className="block ghost-orange">work.</span>
          </h1>
          <div className="mt-6 text-white/45 text-sm font-light leading-relaxed text-right flex flex-col gap-2">
            <p>{profile.location}</p>
            <a className="hover:text-[#ff6b1a]" href={`mailto:${profile.emails[0]}`}>
              {profile.emails[0]}
            </a>
            <a className="hover:text-[#ff6b1a]" href={`mailto:${profile.emails[1]}`}>
              {profile.emails[1]}
            </a>
            <a
              className="hover:text-[#ff6b1a]"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
