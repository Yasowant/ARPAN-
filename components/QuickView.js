"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/site";
import { formatPrice, categories } from "@/lib/products";

export default function QuickView({ product, images, start = 0, onClose }) {
  const [active, setActive] = useState(start);
  const [size, setSize] = useState(product.sizes?.length === 1 ? product.sizes[0] : "");
  const cat = categories.find((c) => c.id === product.category);
  const off = product.mrp && product.mrp > product.price ? Math.round((1 - product.price / product.mrp) * 100) : 0;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [images.length, onClose]);

  const msg = `Hi ARPANÉ! I'd like to order the "${product.name}" (${cat?.name}${product.price ? `, ${formatPrice(product.price)}` : ""})${size ? ` in size ${size}` : ""}. Is it available?`;

  // Rendered into <body> so the card's hover animation can't trap it
  return createPortal(
    <div className="qv-backdrop" onClick={onClose}>
      <div className="qv" role="dialog" aria-modal="true" aria-label={product.name} onClick={(e) => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose} aria-label="Close">×</button>
        <div className="qv-gallery">
          <div className="qv-main">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[active]?.replace(/w=800&h=1000/, "w=1000&h=1250")} alt={product.name} />
            {images.length > 1 && (
              <>
                <button className="qv-nav qv-prev" onClick={() => setActive((active - 1 + images.length) % images.length)} aria-label="Previous photo">‹</button>
                <button className="qv-nav qv-next" onClick={() => setActive((active + 1) % images.length)} aria-label="Next photo">›</button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="qv-thumbs">
              {images.map((src, i) => (
                <button key={src} className={`thumb ${i === active ? "is-active" : ""}`} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src.replace(/w=800&h=1000/, "w=160&h=200")} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="qv-info">
          <span className="product-cat">{cat?.name}</span>
          <h2>{product.name}</h2>
          <p className="qv-price">
            {product.price ? (
              <>
                <strong>{formatPrice(product.price)}</strong>
                {off > 0 && (
                  <>
                    <s>{formatPrice(product.mrp)}</s>
                    <span className="qv-off">{off}% off</span>
                  </>
                )}
              </>
            ) : (
              "Price on WhatsApp"
            )}
          </p>
          <dl className="qv-meta">
            {product.fabric && (<><dt>Fabric</dt><dd>{product.fabric}</dd></>)}
            {product.colour && (<><dt>Colour</dt><dd>{product.colour}</dd></>)}
          </dl>
          {product.sizes && (
            <>
              <p className="qv-label">Select size</p>
              <div className="size-row">
                {product.sizes.map((s) => (
                  <button key={s} className={`size-btn ${size === s ? "is-active" : ""}`} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </>
          )}
          <a className="btn btn-wa" href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> {size ? `Order size ${size} on WhatsApp` : "Enquire on WhatsApp"}
          </a>
          <p className="qv-note">Message us for more photos, colours and measurements. You can also try it on at our Tughlakabad Extension store.</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
