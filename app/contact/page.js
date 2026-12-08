import VisitStore from "@/components/VisitStore";
import ContactForm from "./ContactForm";
import { JsonLd, breadcrumbSchema } from "@/lib/seo";

export const metadata = {
  title: "Visit Our Store in Tughlakabad Extension",
  description: "Visit ARPANÉ Women's Collection in Tughlakabad Extension, New Delhi 110019 — near Govindpuri metro, Kalkaji and Okhla. Store timings, map and directions. Call or WhatsApp +91 88263 64963.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("Visit Us", "/contact")} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Visit &amp; Contact</span>
          <h1>We&apos;d love to see you</h1>
          <p>Drop by the boutique in Tughlakabad Extension, or message us on WhatsApp anytime.</p>
        </div>
      </section>

      <VisitStore heading={false} />

      <section className="section section-blush">
        <div className="container narrow">
          <div className="section-head">
            <span className="eyebrow">Send a Message</span>
            <h2>Tell us what you&apos;re looking for</h2>
            <p>Your message opens straight in WhatsApp — no forms, no waiting.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
