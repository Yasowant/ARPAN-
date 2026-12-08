// ─────────────────────────────────────────────────────────────
//  Product catalogue — ARPANÉ kurtis, tops & slacks.
//  Photos are free-to-use Unsplash images (unsplash.com/license).
//  To use your own shop photo, put it in /public/products/ and set
//  image: "/products/your-photo.jpg"
//  Set price to a number (e.g. 2499) to show it, or leave null
//  to show "Price on WhatsApp".
// ─────────────────────────────────────────────────────────────

// Builds an Unsplash CDN URL, cropped to the size we need
export const photo = (id, w = 800, h = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

export const categories = [
  { id: "kurtis", name: "Kurtis", blurb: "Printed, embroidered & kurti sets", image: photo("1741847639057-b51a25d42892", 600, 600) },
  { id: "tops", name: "Tops", blurb: "Shirts, blouses & everyday tops", image: photo("1764337593519-c51a77b4fc3d", 600, 600) },
  { id: "slacks", name: "Slacks", blurb: "Wide-leg, straight & smart trousers", image: photo("1687825515654-23620796760c", 600, 600) },
];

export const products = [
  { id: 1, name: "White Block-Print Kurti Set", category: "kurtis", tag: "Bestseller", price: null, image: photo("1745313452052-0e4e341f326c") },
  { id: 2, name: "Pink Floral Kurti Set", category: "kurtis", tag: "New", price: null, image: photo("1741847639057-b51a25d42892") },
  { id: 3, name: "Red Embroidered Kurti", category: "kurtis", tag: "Festive", price: null, image: photo("1759840278361-f1adc75529a1") },
  { id: 4, name: "Navy Printed Kurti", category: "kurtis", tag: null, price: null, image: photo("1768289222318-fd35f29a8403") },
  { id: 5, name: "Floral Print Shirt Top", category: "tops", tag: "Trending", price: null, image: photo("1764337593519-c51a77b4fc3d") },
  { id: 6, name: "Mustard Off-Shoulder Top", category: "tops", tag: "New", price: null, image: photo("1610476650745-58700c3defa5") },
  { id: 7, name: "White Sleeveless Shirt", category: "tops", tag: null, price: null, image: photo("1770294758906-c8762abb2c8b") },
  { id: 8, name: "Blue Floral Top", category: "tops", tag: "Daily Wear", price: null, image: photo("1763294632433-a0c7680720e1") },
  { id: 9, name: "Olive Wide-Leg Slacks", category: "slacks", tag: "New", price: null, image: photo("1687825515654-23620796760c") },
  { id: 10, name: "Beige Wide-Leg Trousers", category: "slacks", tag: null, price: null, image: photo("1789110853687-71692f0e86be") },
  { id: 11, name: "Striped High-Waist Slacks", category: "slacks", tag: "Trending", price: null, image: photo("1789110854083-e4752bded644") },
  { id: 12, name: "Rust Straight-Fit Slacks", category: "slacks", tag: null, price: null, image: photo("1551854838-212c50b4c184") },
];

// Photos used on the home and about pages
export const sitePhotos = {
  heroMain: photo("1768478701597-bfcb51cd6cc2", 600, 980),
  heroLeft: photo("1789110519554-bdca2e4549e5", 420, 660),
  heroRight: photo("1762777777819-4d9aa5529368", 420, 660),
  about: photo("1765529374855-7353c3c47fc6", 700, 1000),
};

export function formatPrice(p) {
  if (p == null) return null;
  return "₹" + Number(p).toLocaleString("en-IN");
}
