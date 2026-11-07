import Image from "next/image";
import profile from "@/data/profile.json";

const src = profile.aboutPhoto || profile.avatar;

export default function AboutPortrait({ className = "", priority = false }) {
  return (
    <div
      className={`about-portrait relative overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ${className}`}
    >
      <Image
        src={src}
        alt={`${profile.name} — software developer`}
        width={600}
        height={800}
        priority={priority}
        quality={75}
        className="h-full w-full object-cover object-top"
        sizes="(max-width: 768px) 70vw, 300px"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/50 via-transparent to-transparent" />
    </div>
  );
}
