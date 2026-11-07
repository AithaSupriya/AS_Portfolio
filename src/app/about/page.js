import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const metadata = {
  title: "About — Bhargavi Karre, Software Developer",
  description: "Bhargavi Karre is a software developer in Hyderabad. Two years at Visys Cloud Technologies building React.js, Node.js, and PostgreSQL products: VShiftX, Doctor in a Box, and Cinemates.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
