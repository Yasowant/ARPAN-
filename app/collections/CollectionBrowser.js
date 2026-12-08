"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

export default function CollectionBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("category") || "all";
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState("");

  useEffect(() => setActive(params.get("category") || "all"), [params]);

  const select = (id) => {
    setActive(id);
    router.replace(id === "all" ? "/collections" : `/collections?category=${id}`, { scroll: false });
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => (active === "all" || p.category === active) && (!q || p.name.toLowerCase().includes(q))
    );
  }, [active, query]);

  return (
    <>
      <div className="filters">
        <div className="chips" role="tablist" aria-label="Categories">
          <button className={`chip ${active === "all" ? "active" : ""}`} onClick={() => select("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} className={`chip ${active === c.id ? "active" : ""}`} onClick={() => select(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search the collection…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
      </div>

      {list.length ? (
        <div className="product-grid">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="empty">
          <p>We couldn&apos;t find that here — but we may have it in store!</p>
          <a className="btn btn-wa" href={whatsappLink(`Hi ARPANÉ! Do you have "${query}"?`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> Ask us on WhatsApp
          </a>
        </div>
      )}

      <div className="note-card">
        <strong>New stock arrives every week.</strong> Our full range is much bigger than what&apos;s online —
        <a href={whatsappLink("Hi ARPANÉ! Please share photos of your latest arrivals.")} target="_blank" rel="noopener noreferrer"> ask for the latest photos on WhatsApp</a>.
      </div>
    </>
  );
}
