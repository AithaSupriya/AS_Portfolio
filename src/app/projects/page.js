import { Suspense } from "react";
import PageShell from "../../components/PageShell";
import ProjectsPage from "../../views/projects";

export const metadata = {
  title: "Projects — Bhargavi Karre",
  description:
    "Selected production work by Bhargavi Karre: VShiftX, Cinemates, scan4discount, Ai4bazaar, and more.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-dvh bg-[#121212]" aria-hidden />}>
        <ProjectsPage />
      </Suspense>
    </PageShell>
  );
}
