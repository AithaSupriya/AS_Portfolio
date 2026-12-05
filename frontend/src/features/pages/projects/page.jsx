import Footer from "@/components/Footer";
import PageShell from "@/components/PageShell";
import ProjectsPage from "@/features/views/projects";

export const metadata = {
  title: "Projects — Aitha Supriya",
  description:
    "Featured portfolio projects including Anahata AI, VShiftX, Cinemates, scan4discount, AI4Bazaar, and more.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return (
    <PageShell>
      <ProjectsPage />
      <Footer />
    </PageShell>
  );
}
