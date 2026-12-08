import GarmentArt from "./GarmentArt";
import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "@/lib/site";
import { formatPrice, categories } from "@/lib/products";

export default function ProductCard({ product }) {
  const cat = categories.find((c) => c.id === product.category);
  const price = formatPrice(product.price);
  const msg = `Hi ARPANÉ! I'm interested in the "${product.name}" (${cat?.name}). Please share price, colours and sizes.`;

  return (
    <article className="product">
      <div className="product-media">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <GarmentArt type="kurti" colors={["#5b1a33", "#e9c46a"]} pid={`p${product.id}`} />
        )}
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </div>
      <div className="product-body">
        <span className="product-cat">{cat?.name}</span>
        <h3>{product.name}</h3>
        <p className="product-price">{price ?? "Price on WhatsApp"}</p>
        <a className="btn btn-wa btn-sm" href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={16} /> Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
