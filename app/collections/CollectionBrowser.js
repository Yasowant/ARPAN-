"use client";

import { useMemo, useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import { categories, products, colours, sizesList, priceBounds, formatPrice } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

const pricePresets = [
  { label: "Under ₹700", min: 0, max: 699 },
  { label: "₹700 – ₹1,000", min: 700, max: 1000 },
  { label: "₹1,000 – ₹1,500", min: 1000, max: 1500 },
  { label: "₹1,500 – ₹2,000", min: 1500, max: 2000 },
  { label: "Above ₹2,000", min: 2000, max: Infinity },
];

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest first" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "discount", label: "Biggest discount" },
];

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export default function CollectionBrowser() {
  // Starts on "All" so every product is in the server-rendered HTML (good for SEO),
  // then picks up ?category= from the URL in the browser.
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState(priceBounds.min);
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);
  const [sizes, setSizes] = useState([]);
  const [cols, setCols] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [onSale, setOnSale] = useState(false);
  const [sort, setSort] = useState("featured");
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    const read = () => setActive(new URLSearchParams(window.location.search).get("category") || "all");
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const select = (id) => {
    setActive(id);
    window.history.replaceState(null, "", id === "all" ? "/collections" : `/collections?category=${id}`);
  };

  // Options that exist in the current category
  const inCategory = useMemo(() => products.filter((p) => active === "all" || p.category === active), [active]);
  const availableColours = colours.filter((c) => inCategory.some((p) => p.colour === c.id));
  const availableSizes = sizesList.filter((s) => inCategory.some((p) => p.sizes?.includes(s)));
  const availableFabrics = [...new Set(inCategory.map((p) => p.fabric).filter(Boolean))].sort();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = inCategory.filter(
      (p) =>
        (!q || `${p.name} ${p.colour} ${p.fabric}`.toLowerCase().includes(q)) &&
        p.price >= minPrice &&
        p.price <= maxPrice &&
        (!sizes.length || sizes.some((s) => p.sizes?.includes(s))) &&
        (!cols.length || cols.includes(p.colour)) &&
        (!fabrics.length || fabrics.includes(p.fabric)) &&
        (!onSale || (p.mrp && p.mrp > p.price))
    );
    const disc = (p) => (p.mrp ? 1 - p.price / p.mrp : 0);
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "new") out.sort((a, b) => (b.tag === "New") - (a.tag === "New") || b.id - a.id);
    if (sort === "discount") out.sort((a, b) => disc(b) - disc(a));
    return out;
  }, [inCategory, query, minPrice, maxPrice, sizes, cols, fabrics, onSale, sort]);

  const priceActive = minPrice !== priceBounds.min || maxPrice !== priceBounds.max;
  const activeCount = (priceActive ? 1 : 0) + sizes.length + cols.length + fabrics.length + (onSale ? 1 : 0);
  const clearAll = () => {
    setMinPrice(priceBounds.min); setMaxPrice(priceBounds.max);
    setSizes([]); setCols([]); setFabrics([]); setOnSale(false); setQuery("");
  };
  const setPreset = (p) => {
    setMinPrice(Math.max(priceBounds.min, p.min));
    setMaxPrice(Math.min(priceBounds.max, p.max));
  };
  const step = 50;

  return (
    <>
      <div className="filters">
        <div className="chips" role="tablist" aria-label="Categories">
          <button className={`chip ${active === "all" ? "active" : ""}`} onClick={() => select("all")}>
            All <span className="chip-count">{products.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} className={`chip ${active === c.id ? "active" : ""}`} onClick={() => select(c.id)}>
              {c.name} <span className="chip-count">{products.filter((p) => p.category === c.id).length}</span>
            </button>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search kurtis, tops, slacks…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
      </div>

      <div className="shop">
        <aside className={`filter-panel ${panelOpen ? "is-open" : ""}`} aria-label="Filters">
          <div className="fp-head">
            <h3>Filters {activeCount > 0 && <span className="fp-badge">{activeCount}</span>}</h3>
            {activeCount > 0 && <button className="link-btn" onClick={clearAll}>Clear all</button>}
            <button className="fp-close" onClick={() => setPanelOpen(false)} aria-label="Close filters">×</button>
          </div>

          <div className="fp-group">
            <h4>Price range</h4>
            <div className="range">
              <div className="range-track">
                <span
                  className="range-fill"
                  style={{
                    left: `${((minPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100}%`,
                    right: `${100 - ((maxPrice - priceBounds.min) / (priceBounds.max - priceBounds.min)) * 100}%`,
                  }}
                />
              </div>
              <input type="range" min={priceBounds.min} max={priceBounds.max} step={step} value={minPrice}
                onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice - step))} aria-label="Minimum price" />
              <input type="range" min={priceBounds.min} max={priceBounds.max} step={step} value={maxPrice}
                onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice + step))} aria-label="Maximum price" />
            </div>
            <div className="range-inputs">
              <label>Min<input type="number" min={priceBounds.min} max={maxPrice} step={step} value={minPrice}
                onChange={(e) => setMinPrice(Math.max(priceBounds.min, Math.min(Number(e.target.value) || 0, maxPrice)))} /></label>
              <span>–</span>
              <label>Max<input type="number" min={minPrice} max={priceBounds.max} step={step} value={maxPrice}
                onChange={(e) => setMaxPrice(Math.min(priceBounds.max, Math.max(Number(e.target.value) || 0, minPrice)))} /></label>
            </div>
            <div className="preset-list">
              {pricePresets.map((p) => {
                const on = minPrice === Math.max(priceBounds.min, p.min) && maxPrice === Math.min(priceBounds.max, p.max);
                return (
                  <button key={p.label} className={`preset ${on ? "is-active" : ""}`} onClick={() => setPreset(p)}>{p.label}</button>
                );
              })}
            </div>
          </div>

          <div className="fp-group">
            <h4>Size</h4>
            <div className="size-row">
              {availableSizes.map((s) => (
                <button key={s} className={`size-btn ${sizes.includes(s) ? "is-active" : ""}`} onClick={() => setSizes(toggle(sizes, s))}>{s}</button>
              ))}
            </div>
          </div>

          <div className="fp-group">
            <h4>Colour</h4>
            <div className="swatches">
              {availableColours.map((c) => (
                <button key={c.id} className={`swatch ${cols.includes(c.id) ? "is-active" : ""}`} onClick={() => setCols(toggle(cols, c.id))} title={c.id}>
                  <span style={{ background: c.hex }} />
                  {c.id}
                </button>
              ))}
            </div>
          </div>

          <div className="fp-group">
            <h4>Fabric</h4>
            {availableFabrics.map((f) => (
              <label key={f} className="check">
                <input type="checkbox" checked={fabrics.includes(f)} onChange={() => setFabrics(toggle(fabrics, f))} /> {f}
              </label>
            ))}
          </div>

          <div className="fp-group">
            <label className="check">
              <input type="checkbox" checked={onSale} onChange={() => setOnSale(!onSale)} /> On sale only
            </label>
          </div>

          <button className="btn btn-primary fp-apply" onClick={() => setPanelOpen(false)}>Show {list.length} items</button>
        </aside>

        <div className="shop-main">
          <div className="shop-bar">
            <button className="btn btn-outline btn-sm fp-toggle" onClick={() => setPanelOpen(true)}>
              Filters{activeCount > 0 ? ` (${activeCount})` : ""}
            </button>
            <p className="result-count">
              {list.length} {list.length === 1 ? "item" : "items"}
              {priceActive && ` · ${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`}
            </p>
            <label className="sort">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {sorts.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
          </div>

          {activeCount > 0 && (
            <div className="active-filters">
              {priceActive && <button onClick={() => { setMinPrice(priceBounds.min); setMaxPrice(priceBounds.max); }}>{formatPrice(minPrice)} – {formatPrice(maxPrice)} ×</button>}
              {sizes.map((s) => <button key={s} onClick={() => setSizes(toggle(sizes, s))}>Size {s} ×</button>)}
              {cols.map((c) => <button key={c} onClick={() => setCols(toggle(cols, c))}>{c} ×</button>)}
              {fabrics.map((f) => <button key={f} onClick={() => setFabrics(toggle(fabrics, f))}>{f} ×</button>)}
              {onSale && <button onClick={() => setOnSale(false)}>On sale ×</button>}
            </div>
          )}

          {list.length ? (
            <div className="product-grid shop-grid">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="empty">
              <p>Nothing matches these filters online — but we may have it in store!</p>
              <div className="hero-actions" style={{ justifyContent: "center" }}>
                <button className="btn btn-outline" onClick={clearAll}>Clear filters</button>
                <a className="btn btn-wa" href={whatsappLink(`Hi ARPANÉ! I'm looking for ${query || "something specific"}. Do you have it?`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Ask us on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
      {panelOpen && <div className="fp-backdrop" onClick={() => setPanelOpen(false)} />}

      <div className="note-card">
        <strong>New stock arrives every week.</strong> Our full range is much bigger than what&apos;s online —
        <a href={whatsappLink("Hi ARPANÉ! Please share photos of your latest arrivals.")} target="_blank" rel="noopener noreferrer"> ask for the latest photos on WhatsApp</a>.
      </div>
    </>
  );
}
