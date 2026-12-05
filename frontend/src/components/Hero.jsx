import profile from "@/data/profile.json";

export default function Hero() {
  return (
    <section
      className="relative isolate min-h-svh flex flex-col justify-center px-6 py-28 md:px-24 overflow-hidden"
    >
      <picture aria-hidden="true" className="absolute inset-0 -z-20">
        <source media="(max-width: 767px)" srcSet="/photo/hero-ai-m.webp" />
        <img src="/photo/hero-ai.webp" alt="" fetchPriority="high" className="h-full w-full object-cover object-[68%_18%] md:object-top" />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/20" />
      <div className="relative z-10 max-w-5xl">
        <p className="hero-label text-[10px] md:text-xs text-[#ff6b1a] tracking-[0.2em] uppercase font-bold mb-6">
          {profile.heroLabel}
        </p>

        <h1
          className="font-black tracking-tighter leading-[0.75] mb-12 flex flex-col relative z-10 hero-clamp-text"
        >
          <span className="hero-line block ghost z-0">Hey, I'm</span>
          <span className="block text-white -mt-2 md:-mt-6 z-10 hero-perspective">
            {profile.heroName}
          </span>
        </h1>

        <div className="max-w-lg hero-sub flex flex-col gap-6">
          {profile.heroLines.map((line) => (
            <p key={line} className="text-sm md:text-base text-white/85 leading-relaxed">
              {line.split("*").map((part, index) => index % 2
                ? <strong key={index} className="font-semibold text-white">{part}</strong>
                : part)}
            </p>
          ))}

          <p className="mt-8 text-[10px] text-white/40 tracking-[0.4em] uppercase font-medium">
            Explore ↓
          </p>
        </div>
      </div>

    </section>
  );
}
