import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";

export const metadata = {
  title: {
    default: "ARPANÉ — Women's Collection | Elegance Made Beautiful",
    template: "%s | ARPANÉ Women's Collection",
  },
  description: site.description,
  keywords: [
    "ARPANÉ", "women's boutique Delhi", "Tughlakabad Extension boutique", "kurtis New Delhi",
    "ladies tops", "women's slacks", "kurti sets", "women's clothing store South Delhi",
  ],
  openGraph: {
    title: "ARPANÉ — Women's Collection",
    description: site.description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport = {
  themeColor: "#5b1a33",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "ARPANÉ Women's Collection",
  slogan: site.tagline,
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pincode,
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
