import {
  SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss, SiTypescript,
  SiNodedotjs, SiExpress, SiPostgresql, SiPostman, SiRazorpay,
} from "react-icons/si";
import { TbSql, TbApi, TbLock, TbQrcode, TbMapPin, TbWebhook, TbBrandAws, TbRobot } from "react-icons/tb";
import profile from "@/data/profile.json";

export const SECTION = { label: profile.sectionAbout };

export const HEADING = profile.heading;

export const BIO = profile.bio;

export const RESUME_URL = profile.resumeUrl;

export const TECH = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "SQL", icon: TbSql, color: "#ff6b1a" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#E2E8F0" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "REST APIs", icon: TbApi, color: "#ff6b1a" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
];

export const CREATIVE = [
  { name: "Amazon Bedrock", icon: TbBrandAws, color: "#FF9900" },
  { name: "AgentCore", icon: TbBrandAws, color: "#FF9900" },
  { name: "Strands SDK", icon: TbRobot, color: "#ff6b1a" },
  { name: "RAG", icon: TbRobot, color: "#ff6b1a" },
  { name: "Web automation", icon: TbRobot, color: "#ff6b1a" },
  { name: "AWS S3", icon: TbBrandAws, color: "#FF9900" },
  { name: "Razorpay", icon: SiRazorpay, color: "#FFFFFF" },
  { name: "Webhooks", icon: TbWebhook, color: "#ff6b1a" },
  { name: "Tenant auth", icon: TbLock, color: "#A78BFA" },
  { name: "QR attendance", icon: TbQrcode, color: "#34D399" },
  { name: "GPS geofence", icon: TbMapPin, color: "#F472B6" },
];

export const EXPERIENCE = profile.experience;

/** High-contrast pills for skill lists (home + about pages). */
export const SKILL_CHIP =
  "px-4 py-2 flex items-center gap-2 rounded-full text-[10px] text-white tracking-widest uppercase bg-[#0f0f0f] border border-white/30 font-semibold shadow-[0_2px_12px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#ff6b1a]/60 cursor-default";

export const SKILL_CHIP_SM =
  "flex-shrink-0 px-3 py-1.5 flex items-center gap-1.5 rounded-full text-[8px] text-white tracking-wider uppercase font-semibold bg-[#0f0f0f] border border-white/30 shadow-[0_2px_10px_rgba(0,0,0,0.4)]";

export const SKILL_CHIP_MD =
  "px-3 py-1.5 flex items-center gap-1.5 rounded-full text-[9px] text-white tracking-wider uppercase font-semibold bg-[#0f0f0f] border border-white/30 shadow-[0_2px_10px_rgba(0,0,0,0.4)]";

export function experiencePeriodClass(exp, size = "default") {
  if (size === "sm") {
    return exp.kind === "education"
      ? "text-[9px] text-white/85 uppercase tracking-widest"
      : "text-[8px] text-white/60 uppercase tracking-widest";
  }
  if (size === "md") {
    return exp.kind === "education"
      ? "text-[10px] text-white/85 tracking-widest uppercase mt-0.5"
      : "text-[9px] text-white/55 tracking-widest uppercase mt-0.5";
  }
  return exp.kind === "education"
    ? "text-white/85 text-[10px] tracking-widest uppercase mt-1"
    : "text-white/60 text-[10px] tracking-widest uppercase mt-1";
}

export function experienceRoleClass(exp, size = "default") {
  if (size === "sm") {
    return exp.kind === "education"
      ? "text-[11px] text-white font-semibold tracking-wide uppercase"
      : "text-[10px] text-white font-medium tracking-wide uppercase";
  }
  if (size === "md") {
    return exp.kind === "education"
      ? "text-white text-[13px] font-bold tracking-wide uppercase"
      : "text-white/90 text-[12px] font-semibold tracking-wide uppercase";
  }
  return exp.kind === "education"
    ? "text-white text-sm font-semibold"
    : "text-white/85 text-sm font-medium";
}
