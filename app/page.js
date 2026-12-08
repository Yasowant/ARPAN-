import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";
import ProductCard from "@/components/ProductCard";
import VisitStore from "@/components/VisitStore";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon, SparkIcon, HeartIcon, BagIcon, NeedleIcon } from "@/components/Icons";
import { categories, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";

const featuredIds = [1, 3, 7, 5, 10, 11, 4, 8];
const featured = featuredIds.map((id) => products.find((p) => p.id === id));

const promises = [
  { icon: <SparkIcon />, title: "Handpicked Designs", text: "Every piece is chosen for its fabric, finish and fall — nothing ordinary makes it to our racks." },
  { icon: <HeartIcon />, title: "Only for Women", text: "A boutique dedicated entirely to women, from everyday kurtis to once-in-a-lifetime bridal wear." },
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
              Sarees, suits, kurtis, lehengas and modern sets — curated with love for every woman and every occasion.
            </p>
            <div className="hero-actions">
              <Link href="/collections" className="btn btn-primary">Explore Collection</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon size={18} /> Shop on WhatsApp
              </a>
            </div>
            <ul className="hero-points">
              <li>✦ Festive &amp; Bridal</li>
              <li>✦ Daily Wear</li>
              <li>✦ Indo-Western</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="arch arch-main">
              <GarmentArt type="lehenga" colors={["#7a1f3d", "#d4a373"]} pid="hero1" />
            </div>
            <div className="arch arch-side arch-left">
              <GarmentArt type="saree" colors={["#2f4f4f", "#e9c46a"]} pid="hero2" />
            </div>
            <div className="arch arch-side arch-right">
              <GarmentArt type="suit" colors={["#b5838d", "#ffe5d9"]} pid="hero3" />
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
              Sarees ✦ Anarkali Suits ✦ Kurtis ✦ Bridal Lehengas ✦ Gowns ✦ Co-ord Sets ✦ Dupattas ✦ Festive Wear ✦&nbsp;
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
                  <GarmentArt type={c.art} colors={c.colors} pid={`cat-${c.id}`} />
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
            <span className="eyebrow eyebrow-light">Bridal &amp; Festive Edit</span>
            <h2>Your special day deserves something extraordinary</h2>
            <p>Lehengas, heavy sarees and festive suits — book a visit and we&apos;ll keep the best pieces ready for you.</p>
          </div>
          <a className="btn btn-gold" href={whatsappLink("Hi ARPANÉ! I'd like to book a visit to see your bridal & festive collection.")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Book a Visit
          </a>
        </div>
      </section>

      <VisitStore />
    </>
  );
}
