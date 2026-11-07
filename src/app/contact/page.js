import PageShell from "@/components/PageShell";
import ContactPage from "@/views/contact";

export const metadata = {
  title: "Contact — Bhargavi Karre",
  description: "Contact Bhargavi Karre, software developer in Hyderabad. Email and LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
