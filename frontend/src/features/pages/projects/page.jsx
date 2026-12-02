import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import ProjectsPage from "@/features/views/projects";

export const metadata = {
  title: "Projects — Aitha Supriya",
  description:
    "Featured portfolio projects including Anahata AI, VShiftX, Cinemates, scan4discount, Ai4bazaar, and more.",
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
