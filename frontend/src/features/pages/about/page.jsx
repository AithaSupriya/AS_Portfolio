import Footer from "@/components/Footer";
import PageShell from "@/components/PageShell";
import AboutPage from "@/features/views/about";

export const metadata = {
  title: "About — Aitha Supriya, Software Developer",
  description: "Aitha Supriya is a full stack developer in Hyderabad who builds multi-tenant web applications and deploys AI agents on AWS.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
      <Footer />
    </PageShell>
  );
}
