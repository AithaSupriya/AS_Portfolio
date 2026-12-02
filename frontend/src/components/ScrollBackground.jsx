"use client";

import { useEffect, useRef } from "react";

const scenes = [
  { image: "hero-ai", mobilePosition: "68% 18%" },
  { image: "home-about", section: "about-section", bridge: true },
  { image: "about-ai", section: "about-section", mobilePosition: "right top" },
  { image: "about-work", section: "work-section", bridge: true },
  { image: "project-ai", section: "work-section", mobilePosition: "center top" },
  { image: "work-contact", section: "contact-section", bridge: true },
  { image: "contact-ai", section: "contact-section", mobilePosition: "right top" },
  { image: "contact-footer", bridge: true },
];

const sectionIds = [...new Set(scenes.map(({ section }) => section).filter(Boolean))];
const clamp = (value) => Math.max(0, Math.min(1, value));
const smoothstep = (value) => value * value * (3 - 2 * value);

export default function ScrollBackground() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const layers = background.querySelectorAll("picture");
    const page = background.closest("main");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = null;
    let scrollPosition = window.scrollY;
    let previousTime = null;

    function update(time) {
      frame = null;
      const height = window.innerHeight;
      const target = window.scrollY;
      const remaining = target - scrollPosition;
      const settling = !reducedMotion.matches && Math.abs(remaining) > 1;
      const elapsed = previousTime === null ? 16 : time - previousTime;
      previousTime = settling ? time : null;
      scrollPosition = settling
        ? scrollPosition + remaining * (1 - Math.exp(-elapsed / 145))
        : target;

      const tops = Object.fromEntries(sectionIds.map((id) => [
        id,
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) + target - scrollPosition,
      ]));
      const maxScroll = document.documentElement.scrollHeight - height;
      const footerBlend = clamp(1 - (maxScroll - scrollPosition) / (height * 0.65));
      const blends = scenes.slice(1).map(({ section, bridge }) => {
        if (!section) return reducedMotion.matches ? Number(footerBlend >= 0.5) : smoothstep(footerBlend);

        const top = tops[section] / height;
        if (reducedMotion.matches) return Number(top <= (bridge ? 0.95 : 0.3));

        // Hold the in-between pose as the next section crosses the center of the screen.
        const progress = bridge ? (1.3 - top) / 0.55 : (0.4 - top) / 0.5;
        return smoothstep(clamp(progress));
      });
      const opaqueLayer = blends.lastIndexOf(1) + 1;

      layers.forEach((layer, index) => {
        const entering = index === 0 ? 1 : blends[index - 1];
        const leaving = blends[index] ?? 0;
        layer.style.opacity = index < opaqueLayer ? 0 : entering;
        layer.style.transform = reducedMotion.matches
          ? "none"
          : `translateY(${(1 - entering - leaving) * 1.2}%) scale(${1.045 + (entering + leaving) * 0.025})`;
      });

      if (settling) scheduleUpdate();
    }

    function scheduleUpdate() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(page);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-dvh overflow-hidden bg-[#0a0a0a]"
    >
      {scenes.map(({ image, mobilePosition = "center top" }, index) => (
        <picture key={image} className="absolute inset-0 motion-safe:will-change-[opacity,transform]" style={{ opacity: index === 0 ? 1 : 0 }}>
          <source media="(max-width: 767px)" srcSet={`/photo/${image}-m.webp`} />
          <img
            src={`/photo/${image}.webp`}
            alt=""
            width={1280}
            height={720}
            fetchPriority={index === 0 ? "high" : "auto"}
            className="h-full w-full object-cover object-[var(--mobile-position)] md:object-top"
            style={{ "--mobile-position": mobilePosition }}
          />
        </picture>
      ))}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
    </div>
  );
}
