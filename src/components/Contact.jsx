"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTION } from "@/app/contact/content";
import profile from "@/data/profile.json";
import { contactMailto } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const boxInput =
  "contact-field w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff6b1a]/60 transition-colors duration-300 text-sm";

export default function Contact({ standalone = false }) {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: "", contact: "", reason: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.contact, message: form.reason }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivery === "mailto") {
        window.location.href = contactMailto({
          name: form.name,
          email: form.contact,
          message: form.reason,
        });
        setForm({ name: "", contact: "", reason: "" });
        setStatus("idle");
        return;
      }
      if (res.ok && data.delivery === "email") {
        setForm({ name: "", contact: "", reason: "" });
        setStatus("sent");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }
      if (!res.ok) {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
        return;
      }
      setStatus("idle");
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (standalone) {
        gsap.from(".contact-label", { y: 25, opacity: 0, duration: 0.5, delay: 0.4 });
        gsap.from(".contact-h", { y: 70, opacity: 0, duration: 0.9, ease: "power4.out", delay: 0.6 });
        gsap.from(".contact-field", { y: 35, opacity: 0, stagger: 0.12, duration: 0.65, delay: 0.8 });
        gsap.from(".contact-btn", { y: 20, opacity: 0, duration: 0.5, delay: 1.2 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.from(".contact-label", { y: 14, opacity: 0, duration: 0.3, ease: "power3.out" })
        .from(".contact-h", { y: 35, opacity: 0, duration: 0.4, ease: "power4.out" }, 0.05)
        .from(".contact-divider", { scaleY: 0, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.1)
        .from(".contact-field", { y: 25, opacity: 0, stagger: 0.08, duration: 0.35, ease: "power3.out" }, 0.18)
        .from(".contact-btn", { y: 15, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.45);

      ScrollTrigger.refresh();
      if (tl.scrollTrigger && tl.scrollTrigger.progress > 0) {
        tl.progress(1);
      }
    }, ref);
    return () => ctx.revert();
  }, [standalone]);

  return (
    <section
      id="contact-section"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 pt-24 md:pt-20 pb-24"
    >
      <p className="contact-label text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-12 font-medium">
        {SECTION.label}
      </p>

      <div className="flex flex-col md:flex-row items-stretch gap-0 w-full max-w-7xl min-h-[65vh]">
        <div className="w-full md:w-[42%] pr-0 md:pr-12">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5" aria-label="Contact form">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="home-contact-name" className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
                Name
              </label>
              <input
                id="home-contact-name"
                suppressHydrationWarning
                className={boxInput}
                type="text"
                placeholder="Your full name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="home-contact-email" className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
                Email
              </label>
              <input
                id="home-contact-email"
                suppressHydrationWarning
                className={boxInput}
                type="email"
                placeholder="email@example.com"
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="home-contact-reason" className="text-[10px] text-white/30 tracking-[0.3em] uppercase">
                Reason
              </label>
              <textarea
                id="home-contact-reason"
                suppressHydrationWarning
                className={boxInput + " resize-none"}
                rows={4}
                placeholder="Tell me what you're working on…"
                required
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
              />
            </div>

            <button
              suppressHydrationWarning
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="contact-btn w-full font-bold py-4 rounded-full text-sm uppercase tracking-widest transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed bg-[#ff6b1a] text-black hover:bg-[#ff8c42]"
            >
              {status === "sending"
                ? "Sending…"
                : status === "sent"
                  ? "Message sent"
                  : status === "error"
                    ? "Try again"
                    : "Send Message"}
            </button>
            {status === "sent" && (
              <p className="text-[#ff6b1a]/80 text-xs text-center mt-3">Thanks — I’ll reply by email soon.</p>
            )}
            {status === "error" && (
              <p className="text-red-400/80 text-xs text-center mt-3">Couldn’t send. Please try again.</p>
            )}
          </form>
        </div>

        <div className="contact-divider hidden md:block w-px self-stretch bg-white/10 mx-8 origin-top" />

        <div className="w-full md:w-[58%] pl-0 md:pl-6 mt-16 md:mt-0 flex flex-col justify-end text-right">
          <h2
            className="contact-h font-black tracking-tighter leading-[0.88]"
            style={{ fontSize: "clamp(2.6rem, 5.5vw, 6.5rem)" }}
          >
            <span className="block text-white">Let's talk</span>
            <span className="block text-white">about the</span>
            <span className="block ghost-orange">work.</span>
          </h2>
          <div className="contact-label mt-6 text-white/45 text-sm font-light leading-relaxed text-right flex flex-col gap-2">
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
