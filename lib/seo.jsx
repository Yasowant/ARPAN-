// ─────────────────────────────────────────────────────────────
//  SEO + AI-search helpers: FAQs and schema.org structured data.
//  Google, Bing, ChatGPT, Gemini and Perplexity read this data to
//  understand who ARPANÉ is, where it is and what it sells.
// ─────────────────────────────────────────────────────────────
import { site, fullAddress, mapSearchUrl } from "./site";
import { categories, products } from "./products";

// Shown on the home page and sent to search engines as FAQPage data.
// Plain, factual answers are what AI assistants quote — keep them accurate.
export const faqs = [
  {
    q: "Where is ARPANÉ Women's Collection located?",
    a: `ARPANÉ is a women's clothing boutique in ${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.pincode}. The nearest metro station is Govindpuri on the Violet Line, close to Kalkaji, Govindpuri and Okhla.`,
  },
  {
    q: "What does ARPANÉ sell?",
    a: "ARPANÉ sells women's kurtis and kurti sets, tops, shirts and blouses, and slacks and trousers — for daily wear, office wear and festivals.",
  },
  {
    q: "Can I order from ARPANÉ on WhatsApp?",
    a: `Yes. Message ARPANÉ on WhatsApp at ${site.phoneDisplay} with the item you like, and the team will share photos, colours, sizes and price.`,
  },
  {
    q: "What are ARPANÉ's store timings?",
    a: site.hours.map((h) => `${h.days}: ${h.time}`).join(". ") + ".",
  },
  {
    q: "Is ARPANÉ only for women?",
    a: "Yes. ARPANÉ is a boutique made only for women, with handpicked kurtis, tops and slacks.",
  },
  {
    q: "Where can I buy kurtis near Tughlakabad Extension or Govindpuri?",
    a: `ARPANÉ Women's Collection in ${site.address.line1}, ${site.address.city} stocks printed, embroidered and festive kurtis and kurti sets, a short ride from Govindpuri metro, Kalkaji, Okhla, Sangam Vihar and Badarpur.`,
  },
];

const storeId = `${site.url}/#store`;

export function storeSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": storeId,
    name: "ARPANÉ Women's Collection",
    alternateName: ["ARPANE", "Arpane Women's Collection", "ARPANÉ Boutique"],
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/opengraph-image`,
    telephone: site.phoneTel,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    hasMap: mapSearchUrl,
    areaServed: ["Tughlakabad Extension", "Govindpuri", "Kalkaji", "Okhla", "Sangam Vihar", "Badarpur", "South Delhi", "New Delhi"].map(
      (name) => ({ "@type": "Place", name })
    ),
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneTel,
      contactType: "sales",
      availableLanguage: ["English", "Hindi"],
    },
    knowsAbout: ["Kurtis", "Kurti sets", "Women's tops", "Women's slacks", "Women's ethnic wear", "Women's office wear"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ARPANÉ Women's Collection",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        url: `${site.url}/collections?category=${c.id}`,
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: "ARPANÉ Women's Collection",
    inLanguage: "en-IN",
    publisher: { "@id": storeId },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function productListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ARPANÉ Women's Collection — Kurtis, Tops & Slacks",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => {
      const cat = categories.find((c) => c.id === p.category);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.name,
          category: cat?.name,
          image: p.images || p.image,
          brand: { "@type": "Brand", name: "ARPANÉ" },
          url: `${site.url}/collections?category=${p.category}`,
          ...(p.price != null
            ? { offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", seller: { "@id": storeId } } }
            : {}),
        },
      };
    }),
  };
}

export function breadcrumbSchema(name, path) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export { fullAddress };
