import Link from "@/components/Link";
import { useSearchParams } from "react-router-dom";
import profile from "@/data/profile.json";

const projects = profile.works.filter((project) => project.visible !== false);
const categories = [...new Set(projects.map((project) => project.category))];
const featuredProject = projects.find((project) => project.id === "scan4discount");

function initials(title) {
  return title
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function ProjectVisual({ project, className = "" }) {
  if (project.image_url) {
    return (
      <div className={`overflow-hidden bg-[#271912] ${className}`}>
        <img
          src={project.image_url}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center bg-gradient-to-br from-[#321b10] via-[#1c100a] to-[#121212] ${className}`}
    >
      <span className="text-5xl font-black tracking-tighter text-[#ff6b1a]/70">
        {initials(project.title)}
      </span>
    </div>
  );
}

function techList(project) {
  return (project.stack ?? project.services.split(",").map((item) => item.trim())).slice(0, 5);
}

export default function ProjectsPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("cat")?.toLowerCase();
  const category = categories.find((item) => item.toLowerCase() === requested);
  const visible = category ? projects.filter((project) => project.category === category) : projects;
  const showFeatured = featuredProject && visible.some((project) => project.id === featuredProject.id);
  const gridProjects = showFeatured
    ? visible.filter((project) => project.id !== featuredProject.id)
    : visible;

  function selectCategory(option) {
    const next = new URLSearchParams(params);
    if (option) next.set("cat", option);
    else next.delete("cat");
    setParams(next, { preventScrollReset: true });
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pt-28 pb-20 md:px-12 md:pt-36">
      <h1 className="text-5xl font-black tracking-tight text-white sm:text-7xl">Projects</h1>
      <div className="my-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {[null, ...categories].map((option) => (
          <button
            key={option ?? "all"}
            type="button"
            aria-pressed={(category ?? null) === option}
            onClick={() => selectCategory(option)}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition-colors duration-300 hover:border-[#ff6b1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] aria-pressed:border-[#ff6b1a] aria-pressed:bg-[#ff6b1a] aria-pressed:text-black"
          >
            {option ?? "All"}
          </button>
        ))}
      </div>

      {showFeatured && (
        <article className="mb-6 overflow-hidden rounded-3xl border border-[#ff8c42]/25 bg-[#191614] shadow-[0_16px_48px_rgba(0,0,0,0.45)]">
          <div className="grid md:grid-cols-2">
            <ProjectVisual project={featuredProject} className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[22rem]" />
            <div className="flex flex-col p-7 md:p-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#ff8c42]">
                Featured Project
              </p>
              <p className="mt-4 text-sm text-[#ff8c42]">{featuredProject.category}</p>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-white md:text-5xl">
                {featuredProject.title}
              </h2>
              <p className="mt-4 flex-1 text-base leading-relaxed text-white/80">
                {featuredProject.summary}
              </p>
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                <div>
                  <dt className="text-xs text-white/60">RESTful APIs</dt>
                  <dd className="text-2xl font-black text-[#ff9854]">200+</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/60">Loyalty &amp; discount APIs</dt>
                  <dd className="text-2xl font-black text-[#ff9854]">33</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/60">Business modules</dt>
                  <dd className="text-2xl font-black text-[#ff9854]">10</dd>
                </div>
              </dl>
              <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-1.5">
                {techList(featuredProject).map((item) => (
                  <li key={item} className="rounded-full border border-[#ff9854]/25 bg-[#ff9854]/5 px-2.5 py-1 text-[11px] font-semibold text-white/90">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
                <Link href={`/project/${featuredProject.id}`} aria-label={`Read the ${featuredProject.title} case study`} className="rounded-full bg-[#ff6b1a] px-6 py-3 text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-[#ff8c42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191614]">
                  Read case study
                </Link>
                {featuredProject.link && (
                  <a href={featuredProject.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${featuredProject.title} public site`} className="text-[#ff8c42] hover:underline">
                    Visit public site <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      )}

      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {gridProjects.map((project) => (
          <li key={project.id} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#191919] transition-colors duration-300 hover:border-[#ff8c42]/55 focus-within:border-[#ff8c42]/55">
            <ProjectVisual project={project} className="aspect-[16/9]" />
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm text-[#ff8c42]">{project.category}</p>
              <h2 className="mt-2 text-2xl font-bold text-white">{project.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">{project.summary}</p>
              <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                {techList(project).map((item) => (
                  <li key={item} className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/85">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
                <Link href={`/project/${project.id}`} aria-label={`Read the ${project.title} case study`} className="text-white underline underline-offset-4 hover:text-[#ff8c42]">
                  Read case study
                </Link>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${project.title} public site`} className="text-[#ff8c42] hover:underline">
                    Visit public site <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
