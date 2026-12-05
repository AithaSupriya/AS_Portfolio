import Footer from "@/components/Footer";
import PageShell from "@/components/PageShell";
import ContactPage from "@/features/views/contact";

export const metadata = {
  title: "Contact — Aitha Supriya",
  description: "Contact Aitha Supriya, software developer in Hyderabad. Email and LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
      <Footer />
    </PageShell>
  );
}
