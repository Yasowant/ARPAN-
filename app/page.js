import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import VisitStore from "@/components/VisitStore";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon, SparkIcon, HeartIcon, BagIcon, NeedleIcon } from "@/components/Icons";
import { categories, products, sitePhotos } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { JsonLd, faqs, faqSchema } from "@/lib/seo";

const featuredIds = [1, 15, 27, 2, 21, 37, 4, 22];
const featured = featuredIds.map((id) => products.find((p) => p.id === id));

const promises = [
  { icon: <SparkIcon />, title: "Handpicked Designs", text: "Every piece is chosen for its fabric, finish and fall — nothing ordinary makes it to our racks." },
  { icon: <HeartIcon />, title: "Only for Women", text: "A boutique dedicated entirely to women, from everyday kurtis to smart tops and slacks." },
  { icon: <BagIcon />, title: "Order on WhatsApp", text: "See something you love? Message us — we'll share photos, sizes and price right away." },
  { icon: <NeedleIcon />, title: "Fit That Flatters", text: "Visit the store and our team will help you find the right size and style for the occasion." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Women&apos;s Collection · New Delhi</span>
            <h1>
              Elegance <em>Made</em><br /> Beautiful
            </h1>
            <p className="lead">
              Kurtis, tops and slacks for women — handpicked at our boutique in Tughlakabad Extension, New Delhi, for work, festivals and every day.
            </p>
            <div className="hero-actions">
              <Link href="/collections" className="btn btn-primary">Explore Collection</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon size={18} /> Shop on WhatsApp
              </a>
            </div>
            <ul className="hero-points">
              <li>✦ Kurtis &amp; Sets</li>
              <li>✦ Tops</li>
              <li>✦ Slacks</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="arch arch-main">
              <img src={sitePhotos.heroMain} alt="Woman in a printed kurti set at ARPANÉ" fetchPriority="high" />
            </div>
            <div className="arch arch-side arch-left">
              <img src={sitePhotos.heroLeft} alt="" />
            </div>
            <div className="arch arch-side arch-right">
              <img src={sitePhotos.heroRight} alt="" />
            </div>
            <div className="hero-seal">
              <LogoMark size={86} />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              Kurtis ✦ Kurti Sets ✦ Printed Tops ✦ Shirts &amp; Blouses ✦ Wide-Leg Slacks ✦ Trousers ✦ Office Wear ✦ Daily Wear ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Shop by Category</span>
            <h2>Something for every moment</h2>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link key={c.id} href={`/collections?category=${c.id}`} className="cat-card">
                <div className="cat-art">
                  <img src={c.image} alt={c.name} loading="lazy" />
                </div>
                <div className="cat-text">
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <span className="cat-link">View →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section section-blush">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Featured Pieces</span>
            <h2>This season at ARPANÉ</h2>
            <p>Tap any piece to ask about colours, sizes and price on WhatsApp.</p>
          </div>
          <div className="product-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="center-cta">
            <Link href="/collections" className="btn btn-outline">View Full Collection</Link>
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The ARPANÉ Promise</span>
            <h2>Why women love shopping with us</h2>
          </div>
          <div className="promise-grid">
            {promises.map((p) => (
              <div key={p.title} className="promise">
                <span className="promise-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRIDAL BANNER */}
      <section className="banner">
        <div className="container banner-inner">
          <div>
            <span className="eyebrow eyebrow-light">Festive Kurti Edit</span>
            <h2>Look your best for every festival and occasion</h2>
            <p>Embroidered kurtis, kurti sets and smart separates — book a visit and we&apos;ll keep the best pieces ready for you.</p>
          </div>
          <a className="btn btn-gold" href={whatsappLink("Hi ARPANÉ! I'd like to book a visit to see your kurtis, tops and slacks.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Book a Visit
          </a>
        </div>
      </section>

      {/* FAQ — written for Google and AI assistants as much as for shoppers */}
      <section className="section">
        <div className="container narrow">
          <div className="section-head">
            <span className="eyebrow">Good to Know</span>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqSchema()} />
      </section>

      <VisitStore />
    </>
  );
}
