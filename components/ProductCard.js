"use client";

import { useState } from "react";
import GarmentArt from "./GarmentArt";
import QuickView from "./QuickView";
import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/site";
import { formatPrice, categories } from "@/lib/products";

export default function ProductCard({ product }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const cat = categories.find((c) => c.id === product.category);
  const images = product.images?.length ? product.images : product.image ? [product.image] : [];
  const off = product.mrp && product.mrp > product.price ? Math.round((1 - product.price / product.mrp) * 100) : 0;
  const msg = `Hi ARPANÉ! I'm interested in the "${product.name}" (${cat?.name}${product.price ? `, ${formatPrice(product.price)}` : ""}). Please share colours and sizes.`;

  return (
    <article className="product">
      <div className="product-media">
        <button type="button" className="product-open" onClick={() => setOpen(true)} aria-label={`Quick view ${product.name}`}>
          {images.length ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images[active]} alt={`${product.name} — ARPANÉ ${cat?.name}`} loading="lazy" />
          ) : (
            <GarmentArt type="kurti" colors={["#5b1a33", "#e9c46a"]} pid={`p${product.id}`} />
          )}
          <span className="quick-label">Quick view</span>
        </button>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        {off > 0 && <span className="product-off">{off}% off</span>}
      </div>

      {images.length > 1 && (
        <div className="thumbs" role="group" aria-label="More photos">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`thumb ${i === active ? "is-active" : ""}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-label={`Photo ${i + 1} of ${product.name}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src.replace(/w=800&h=1000/, "w=120&h=150")} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <div className="product-body">
        <span className="product-cat">{cat?.name}{product.fabric ? ` · ${product.fabric}` : ""}</span>
        <h3>{product.name}</h3>
        <p className="product-price">
          {product.price ? (
            <>
              <strong>{formatPrice(product.price)}</strong>
              {off > 0 && <s>{formatPrice(product.mrp)}</s>}
            </>
          ) : (
            "Price on WhatsApp"
          )}
        </p>
        {product.sizes && <p className="product-sizes">{product.sizes.join(" · ")}</p>}
        <a className="btn btn-wa btn-sm" href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={16} /> Enquire on WhatsApp
        </a>
      </div>

      {open && <QuickView product={product} images={images} start={active} onClose={() => setOpen(false)} />}
    </article>
  );
}
