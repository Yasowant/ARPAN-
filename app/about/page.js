import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { sitePhotos } from "@/lib/products";
import { JsonLd, breadcrumbSchema } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata = {
  title: "About ARPANÉ — Women's Boutique in New Delhi",
  description: "ARPANÉ is a women-only boutique in Tughlakabad Extension, New Delhi, offering handpicked kurtis, tops and slacks. Elegance Made Beautiful.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema("About", "/about")} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Story</span>
          <h1>An offering of elegance</h1>
          <p>The meaning behind the name, and the promise behind every piece.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="arch arch-about">
              <img src={sitePhotos.about} alt="A woman in a red embroidered kurti" />
            </div>
            <div className="about-seal"><LogoMark size={96} /></div>
          </div>
          <div className="about-copy">
            <h2>What “Arpané” means</h2>
            <p>
              <em>Arpan</em> means an offering — something given with love and care. ARPANÉ is our offering to every
              woman who walks through our doors: clothing that makes her feel graceful, confident and completely herself.
            </p>
            <p>
              Our logo carries that idea. A lotus — the classic symbol of an offering — rests at the peak of the letter A,
              held inside a ring of gold.
            </p>
            <h3>Made only for women</h3>
            <p>
              From everyday kurtis and kurti sets to stylish tops and smart slacks, our boutique in
              Tughlakabad Extension is dedicated entirely to women&apos;s fashion. Every piece is handpicked so you can
              shop with confidence — in store or on WhatsApp.
            </p>
            <div className="hero-actions">
              <Link href="/collections" className="btn btn-primary">See the Collection</Link>
              <a className="btn btn-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Say Hello
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-blush">
        <div className="container values">
          {[
            ["Grace", "Silhouettes and fabrics that move beautifully and feel wonderful to wear."],
            ["Care", "Personal attention — we help you choose what truly suits you."],
            ["Trust", "Honest advice, clear prices on request, and pieces we're proud of."],
          ].map(([t, d]) => (
            <div key={t} className="value">
              <span className="value-mark">✦</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
