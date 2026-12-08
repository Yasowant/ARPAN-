import { Suspense } from "react";
import CollectionBrowser from "./CollectionBrowser";
import { JsonLd, productListSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata = {
  title: "Kurtis, Tops & Slacks Collection",
  description: "Shop kurtis, kurti sets, tops and slacks at ARPANÉ, a women's boutique in Tughlakabad Extension, New Delhi. Ask price, colours and sizes on WhatsApp.",
  alternates: { canonical: "/collections" },
  openGraph: { url: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <JsonLd data={productListSchema()} />
      <JsonLd data={breadcrumbSchema("Collections", "/collections")} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Collection · Curated for every woman</span>
          <h1>Kurtis, Tops &amp; Slacks</h1>
          <p>Pick a category, find your favourite and message us on WhatsApp for price, colours and sizes.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Suspense fallback={<p className="center">Loading collection…</p>}>
            <CollectionBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
