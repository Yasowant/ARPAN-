// ─────────────────────────────────────────────────────────────
//  Product catalogue. To use a real photo, put it in
//  /public/products/ and set  image: "/products/your-photo.jpg"
//  Set price to a number (e.g. 2499) to show it, or leave null
//  to show "Price on WhatsApp".
// ─────────────────────────────────────────────────────────────

export const categories = [
  { id: "sarees", name: "Sarees", blurb: "Silk, georgette & festive drapes", art: "saree", colors: ["#7a1f3d", "#d4a373"] },
  { id: "suits", name: "Suits & Salwar", blurb: "Anarkali, straight & sharara sets", art: "suit", colors: ["#2f4f4f", "#e9c46a"] },
  { id: "kurtis", name: "Kurtis", blurb: "Everyday comfort, effortless style", art: "kurti", colors: ["#b5838d", "#ffe5d9"] },
  { id: "lehengas", name: "Lehengas", blurb: "For weddings & celebrations", art: "lehenga", colors: ["#9d0208", "#f4a261"] },
  { id: "dresses", name: "Dresses & Gowns", blurb: "Western & Indo-western looks", art: "dress", colors: ["#3d405b", "#f2cc8f"] },
  { id: "coords", name: "Co-ord Sets", blurb: "Matching sets, modern ease", art: "coord", colors: ["#6d597a", "#eaac8b"] },
];

export const products = [
  { id: 1, name: "Banarasi Silk Saree", category: "sarees", art: "saree", colors: ["#7a1f3d", "#d4a373"], tag: "Bestseller", price: null, image: null },
  { id: 2, name: "Georgette Party Saree", category: "sarees", art: "saree", colors: ["#023047", "#8ecae6"], tag: "New", price: null, image: null },
  { id: 3, name: "Embroidered Anarkali Suit", category: "suits", art: "suit", colors: ["#2f4f4f", "#e9c46a"], tag: "New", price: null, image: null },
  { id: 4, name: "Chanderi Sharara Set", category: "suits", art: "suit", colors: ["#c9184a", "#ffccd5"], tag: null, price: null, image: null },
  { id: 5, name: "Cotton Printed Kurti", category: "kurtis", art: "kurti", colors: ["#b5838d", "#ffe5d9"], tag: "Daily Wear", price: null, image: null },
  { id: 6, name: "Rayon A-Line Kurti", category: "kurtis", art: "kurti", colors: ["#386641", "#f2e8cf"], tag: null, price: null, image: null },
  { id: 7, name: "Bridal Velvet Lehenga", category: "lehengas", art: "lehenga", colors: ["#9d0208", "#f4a261"], tag: "Bridal", price: null, image: null },
  { id: 8, name: "Pastel Net Lehenga", category: "lehengas", art: "lehenga", colors: ["#c08497", "#fbe2e5"], tag: "Festive", price: null, image: null },
  { id: 9, name: "Flowy Maxi Dress", category: "dresses", art: "dress", colors: ["#3d405b", "#f2cc8f"], tag: null, price: null, image: null },
  { id: 10, name: "Indo-Western Gown", category: "dresses", art: "dress", colors: ["#5f0f40", "#fb8b24"], tag: "Trending", price: null, image: null },
  { id: 11, name: "Linen Co-ord Set", category: "coords", art: "coord", colors: ["#6d597a", "#eaac8b"], tag: "New", price: null, image: null },
  { id: 12, name: "Printed Summer Co-ord", category: "coords", art: "coord", colors: ["#e76f51", "#fefae0"], tag: null, price: null, image: null },
];

export function formatPrice(p) {
  if (p == null) return null;
  return "₹" + Number(p).toLocaleString("en-IN");
}
