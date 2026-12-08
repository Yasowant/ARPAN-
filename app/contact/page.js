import VisitStore from "@/components/VisitStore";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Visit Us",
  description: "Visit ARPANÉ Women's Collection in Tughlakabad Extension, New Delhi. Call or WhatsApp +91 88263 64963.",
};

export default function ContactPage() {
  return (
    <>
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
