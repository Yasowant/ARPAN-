// ─────────────────────────────────────────────────────────────
//  Product catalogue — ARPANÉ kurtis, tops & slacks.
//  Photos are free-to-use Unsplash images (unsplash.com/license).
//
//  Each product:
//    images  – list of photos (first one is the main photo). Use
//              Unsplash photo ids, or your own files: "/products/x.jpg"
//    price   – in ₹ (sample prices — change to your real prices)
//    mrp     – optional original price, shown crossed out
//    sizes   – sizes in stock
//    colour  – used by the colour filter
// ─────────────────────────────────────────────────────────────

// Builds an Unsplash CDN URL, cropped to the size we need
export const photo = (id, w = 800, h = 1000) =>
  id.startsWith("/") || id.startsWith("http")
    ? id
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

// A zoomed-in close-up of one photo (fabric / neckline / fit detail)
const detail = (id, y) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=${y}&fp-z=1.9&w=800&h=1000&q=75`;

// Several shots of the same outfit → use them all.
// Only one shot → add two close-ups so every product has thumbnails.
const gallery = (...ids) =>
  ids.length > 1 ? ids.map((id) => photo(id)) : [photo(ids[0]), detail(ids[0], 0.32), detail(ids[0], 0.72)];

const ALL = ["XS", "S", "M", "L", "XL", "XXL"];
const REG = ["S", "M", "L", "XL", "XXL"];
const STD = ["S", "M", "L", "XL"];

export const categories = [
  { id: "kurtis", name: "Kurtis", blurb: "Printed, embroidered & kurti sets", image: photo("1759840278361-f1adc75529a1", 600, 600) },
  { id: "tops", name: "Tops", blurb: "Shirts, blouses & everyday tops", image: photo("1764337593519-c51a77b4fc3d", 600, 600) },
  { id: "slacks", name: "Slacks", blurb: "Wide-leg, straight & smart trousers", image: photo("1687825515654-23620796760c", 600, 600) },
];

export const sizesList = [...ALL, "Free size"];
export const colours = [
  { id: "Red", hex: "#b3202c" }, { id: "Pink", hex: "#e8899c" }, { id: "Blue", hex: "#2f5d9b" },
  { id: "Green", hex: "#4d7a4a" }, { id: "Yellow", hex: "#e0b43a" }, { id: "Orange", hex: "#d9622b" },
  { id: "Brown", hex: "#7a4b2a" }, { id: "Beige", hex: "#d9c7a7" }, { id: "White", hex: "#f4f1ea" },
  { id: "Black", hex: "#1d1d1d" }, { id: "Purple", hex: "#9b7fb0" }, { id: "Multi", hex: "conic-gradient(#b3202c,#e0b43a,#4d7a4a,#2f5d9b,#b3202c)" },
];

export const products = [
  // ── Kurtis ──────────────────────────────────────────────
  { id: 1, name: "Red Embroidered Kurti Set with Dupatta", category: "kurtis", colour: "Red", fabric: "Cotton blend", price: 2499, mrp: 2999, sizes: REG, tag: "Bestseller",
    images: gallery("1759840278361-f1adc75529a1", "1759840278460-df7d859cca06", "1759840278326-73f26ae8c5c7", "1759840279499-f9de9764b2cf") },
  { id: 2, name: "Pink Ikat Print Kurti Co-ord Set", category: "kurtis", colour: "Pink", fabric: "Rayon", price: 1799, mrp: 2199, sizes: ALL, tag: "New",
    images: gallery("1768033976371-0e4ef195dfa2", "1768033976392-e2085237923a", "1768033976342-6dea958334d2", "1768033976358-875c5dd27fc1") },
  { id: 3, name: "Aqua Ikat Kurti & Pants Set", category: "kurtis", colour: "Multi", fabric: "Cotton", price: 1699, sizes: REG, tag: "Trending",
    images: gallery("1768478701597-bfcb51cd6cc2", "1768478701607-db8c96dbb87f", "1769063382706-8156b3b33eac") },
  { id: 4, name: "Red Floral Kurti Palazzo Set", category: "kurtis", colour: "Red", fabric: "Cotton", price: 1899, mrp: 2299, sizes: REG, tag: "Festive",
    images: gallery("1768289223082-1ead6e5ad5e4", "1768289222413-2ed4528bee86", "1768289222810-49f8e027b2d8", "1768289222419-255b80c65259") },
  { id: 5, name: "Navy Floral Kurti Set", category: "kurtis", colour: "Blue", fabric: "Rayon", price: 1599, sizes: STD, tag: null,
    images: gallery("1768289222345-64b6b53bf78b", "1768289222318-fd35f29a8403", "1768289222386-93b3e854cf31") },
  { id: 6, name: "Blush Pink Kurti Set", category: "kurtis", colour: "Pink", fabric: "Cotton", price: 1499, sizes: REG, tag: null,
    images: gallery("1763971922545-c0ffa1c09cc0", "1763971922538-5802acdd48b8") },
  { id: 7, name: "Printed Tunic & Pants Set", category: "kurtis", colour: "Brown", fabric: "Cotton", price: 1399, sizes: ALL, tag: null,
    images: gallery("1765529375039-13dabeab0684", "1768651925875-d1523ed07cb6") },
  { id: 8, name: "White Block-Print Kurti Set", category: "kurtis", colour: "White", fabric: "Cotton", price: 1299, sizes: REG, tag: "Daily Wear",
    images: gallery("1745313452052-0e4e341f326c") },
  { id: 9, name: "Pink Floral Straight Kurti Set", category: "kurtis", colour: "Pink", fabric: "Cotton", price: 1199, sizes: STD, tag: null,
    images: gallery("1741847639057-b51a25d42892") },
  { id: 10, name: "Blue Floral Kurti Set", category: "kurtis", colour: "Blue", fabric: "Cotton", price: 1349, sizes: REG, tag: null,
    images: gallery("1765529374929-beda4d71be01", "1762777777705-5e5e0ac1027d") },
  { id: 11, name: "Blue Floral Shirt-Kurti Set", category: "kurtis", colour: "Blue", fabric: "Rayon", price: 1249, sizes: ALL, tag: null,
    images: gallery("1768651925876-637f68cd64f6") },
  { id: 12, name: "Pink Floral Kurti & Pants Set", category: "kurtis", colour: "Pink", fabric: "Georgette", price: 999, sizes: STD, tag: "New",
    images: gallery("1762777777819-4d9aa5529368") },
  { id: 13, name: "Floral Print Long Kurti", category: "kurtis", colour: "Pink", fabric: "Rayon", price: 1099, sizes: REG, tag: null,
    images: gallery("1764161148397-022af6e6917e") },
  { id: 14, name: "Blue Printed A-Line Kurti", category: "kurtis", colour: "Blue", fabric: "Cotton", price: 799, sizes: REG, tag: null,
    images: gallery("1767785829225-2f6d286c4cf5") },

  // ── Tops ────────────────────────────────────────────────
  { id: 15, name: "Floral Print Shirt Top", category: "tops", colour: "Pink", fabric: "Rayon", price: 799, mrp: 999, sizes: ALL, tag: "Trending",
    images: gallery("1764337593519-c51a77b4fc3d") },
  { id: 16, name: "Red V-Neck Blouse", category: "tops", colour: "Red", fabric: "Crepe", price: 699, sizes: STD, tag: null,
    images: gallery("1761117228880-df2425bd70da", "1761121317492-57feee4fc674") },
  { id: 17, name: "Red Floral Tie-Front Top", category: "tops", colour: "Red", fabric: "Georgette", price: 749, sizes: ALL, tag: "New",
    images: gallery("1789110521592-044c58391f7f") },
  { id: 18, name: "White Sleeveless Shirt", category: "tops", colour: "White", fabric: "Cotton", price: 599, sizes: ALL, tag: null,
    images: gallery("1770294758906-c8762abb2c8b") },
  { id: 19, name: "Mustard Square-Neck Top", category: "tops", colour: "Yellow", fabric: "Knit", price: 549, sizes: STD, tag: null,
    images: gallery("1610476650745-58700c3defa5") },
  { id: 20, name: "Blue Floral Printed Shirt", category: "tops", colour: "Blue", fabric: "Cotton", price: 849, sizes: REG, tag: "Daily Wear",
    images: gallery("1763294632433-a0c7680720e1") },
  { id: 21, name: "Green Embroidered Peplum Top", category: "tops", colour: "Green", fabric: "Cotton", price: 999, mrp: 1299, sizes: REG, tag: "New",
    images: gallery("1649140337903-4f8a615fea1f", "1649140336105-a4452db77649") },
  { id: 22, name: "Brown Oversized Shirt", category: "tops", colour: "Brown", fabric: "Cotton", price: 899, sizes: ["S", "M", "L"], tag: null,
    images: gallery("1760551600405-54c70e6d7f42", "1760551601753-9bc58cecdb4f", "1760551600149-0d5b1ac496a8", "1760551601459-b75670d45b45") },
  { id: 23, name: "Yellow Floral Bell-Sleeve Top", category: "tops", colour: "Yellow", fabric: "Rayon", price: 749, sizes: REG, tag: null,
    images: gallery("1766471524299-016b52512780") },
  { id: 24, name: "Sage Ribbed Tank Top", category: "tops", colour: "Green", fabric: "Ribbed knit", price: 449, sizes: ["XS", "S", "M", "L"], tag: null,
    images: gallery("1789110855604-b693bd403e43") },
  { id: 25, name: "Pink Printed Short Kurti Top", category: "tops", colour: "Pink", fabric: "Cotton", price: 649, sizes: REG, tag: null,
    images: gallery("1676641141964-b311e8a22d34") },
  { id: 26, name: "Blue Ethnic Print Top", category: "tops", colour: "Blue", fabric: "Cotton", price: 699, sizes: REG, tag: null,
    images: gallery("1649140335107-a458496b5bf3") },

  // ── Slacks ──────────────────────────────────────────────
  { id: 27, name: "Olive Wide-Leg Slacks", category: "slacks", colour: "Green", fabric: "Crepe", price: 1099, mrp: 1399, sizes: ALL, tag: "Bestseller",
    images: gallery("1687825515654-23620796760c") },
  { id: 28, name: "Beige Wide-Leg Trousers", category: "slacks", colour: "Beige", fabric: "Linen blend", price: 999, sizes: REG, tag: null,
    images: gallery("1789110853687-71692f0e86be") },
  { id: 29, name: "Striped High-Waist Slacks", category: "slacks", colour: "White", fabric: "Cotton", price: 949, sizes: STD, tag: "Trending",
    images: gallery("1789110854083-e4752bded644") },
  { id: 30, name: "Rust Straight-Fit Slacks", category: "slacks", colour: "Orange", fabric: "Cotton twill", price: 899, sizes: REG, tag: null,
    images: gallery("1551854838-212c50b4c184") },
  { id: 31, name: "Mustard Linen Pants", category: "slacks", colour: "Yellow", fabric: "Linen", price: 999, sizes: ALL, tag: "New",
    images: gallery("1789110520143-9f54f069b43f") },
  { id: 32, name: "Brown Drawstring Linen Trousers", category: "slacks", colour: "Brown", fabric: "Linen", price: 1049, sizes: REG, tag: null,
    images: gallery("1789110520148-bb52ba37759b") },
  { id: 33, name: "Mint Cropped Trousers", category: "slacks", colour: "Green", fabric: "Cotton", price: 799, sizes: STD, tag: null,
    images: gallery("1789110520410-4fce7246f844") },
  { id: 34, name: "Mauve Cropped Pants", category: "slacks", colour: "Purple", fabric: "Cotton", price: 749, sizes: STD, tag: null,
    images: gallery("1789110520406-ebee1a8b4f23") },
  { id: 35, name: "Red Linen Trousers", category: "slacks", colour: "Red", fabric: "Linen", price: 1099, sizes: REG, tag: null,
    images: gallery("1789110854331-6d3cabfef781") },
  { id: 36, name: "Black Geometric Wide-Leg Pants", category: "slacks", colour: "Black", fabric: "Rayon", price: 899, sizes: ALL, tag: null,
    images: gallery("1789110520755-058df30bf9cb") },
  { id: 37, name: "Black High-Waist Formal Slacks", category: "slacks", colour: "Black", fabric: "Polyester blend", price: 1199, mrp: 1499, sizes: ALL, tag: "Office Wear",
    images: gallery("1789110519554-bdca2e4549e5") },
  { id: 38, name: "Blush Pink Joggers", category: "slacks", colour: "Pink", fabric: "Cotton", price: 699, sizes: STD, tag: null,
    images: gallery("1594633312681-425c7b97ccd1") },
  { id: 39, name: "Tropical Print Palazzo", category: "slacks", colour: "Yellow", fabric: "Rayon", price: 649, sizes: ["Free size"], tag: null,
    images: gallery("1789110520500-de902eeb2b16") },
  { id: 40, name: "Palm Print Palazzo", category: "slacks", colour: "Red", fabric: "Rayon", price: 649, sizes: ["Free size"], tag: null,
    images: gallery("1789110520665-f07353f0afbe") },
  { id: 41, name: "Yellow Belted Trousers", category: "slacks", colour: "Yellow", fabric: "Cotton", price: 949, sizes: REG, tag: null,
    images: gallery("1789110519976-ea1f044db897") },
  { id: 42, name: "Bottle Green Formal Trousers", category: "slacks", colour: "Green", fabric: "Polyester blend", price: 1149, sizes: REG, tag: "Office Wear",
    images: gallery("1599505043552-fa95de5548ac") },
].map((p) => ({ ...p, image: p.images[0] }));

export const priceBounds = {
  min: Math.floor(Math.min(...products.map((p) => p.price)) / 100) * 100,
  max: Math.ceil(Math.max(...products.map((p) => p.price)) / 100) * 100,
};

// Photos used on the home and about pages
export const sitePhotos = {
  heroMain: photo("1768033976371-0e4ef195dfa2", 600, 980),
  heroLeft: photo("1789110519554-bdca2e4549e5", 420, 660),
  heroRight: photo("1762777777819-4d9aa5529368", 420, 660),
  about: photo("1765529374855-7353c3c47fc6", 700, 1000),
};

export function formatPrice(p) {
  if (p == null) return null;
  return "₹" + Number(p).toLocaleString("en-IN");
}
