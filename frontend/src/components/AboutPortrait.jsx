import profile from "@/data/profile.json";

const initials = profile.name.split(" ").map((part) => part[0]).join("");

export default function AboutPortrait({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`about-portrait grid place-items-center rounded-2xl border border-white/20 bg-[#181818] ${className}`}
    >
      <span className="text-7xl font-black tracking-tight text-[#ff6b1a]">{initials}</span>
    </div>
  );
}
