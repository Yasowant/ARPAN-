import { Suspense } from "react";
import CollectionBrowser from "./CollectionBrowser";

export const metadata = {
  title: "Collections",
  description: "Browse ARPANÉ's women's collection — sarees, suits, kurtis, lehengas, dresses and co-ord sets. Enquire instantly on WhatsApp.",
};

export default function CollectionsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Collection</span>
          <h1>Curated for every woman</h1>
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
