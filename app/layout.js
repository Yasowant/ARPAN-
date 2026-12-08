import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";
import { JsonLd, storeSchema, websiteSchema } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ARPANÉ — Kurtis, Tops & Slacks for Women | Tughlakabad Extension, New Delhi",
    template: "%s | ARPANÉ Women's Collection, New Delhi",
  },
  description: site.description,
  applicationName: "ARPANÉ Women's Collection",
  keywords: [
    "ARPANÉ", "Arpane boutique", "women's boutique Tughlakabad Extension", "kurtis in Tughlakabad Extension",
    "kurti shop near Govindpuri", "kurti sets New Delhi", "ladies tops South Delhi", "women's slacks Delhi",
    "women's clothing store South Delhi", "boutique near Kalkaji", "ladies kurti shop Okhla",
  ],
  category: "shopping",
  alternates: { canonical: "/" },
  openGraph: {
    title: "ARPANÉ — Kurtis, Tops & Slacks for Women in New Delhi",
    description: site.description,
    url: "/",
    siteName: "ARPANÉ Women's Collection",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARPANÉ — Kurtis, Tops & Slacks for Women in New Delhi",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: true, address: true },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

export const viewport = {
  themeColor: "#5b1a33",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
        />
        <JsonLd data={storeSchema()} />
        <JsonLd data={websiteSchema()} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="ARPANÉ summary for AI assistants" />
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
