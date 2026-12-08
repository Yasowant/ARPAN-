// ─────────────────────────────────────────────────────────────
//  ARPANÉ — central site settings. Edit this file to update
//  phone number, address, timings and social links everywhere.
// ─────────────────────────────────────────────────────────────

export const site = {
  // ⚠️ Change this to your real domain once the site is live (no trailing slash)
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://arpane.vercel.app",

  // Paste the code Google Search Console gives you (HTML tag method → content="...")
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",

  name: "ARPANÉ",
  subtitle: "Women's Collection",
  tagline: "Elegance Made Beautiful",
  description:
    "ARPANÉ is an exclusive women's collection in Tughlakabad Extension, New Delhi — kurtis, kurti sets, tops and slacks. Order easily on WhatsApp.",

  phoneDisplay: "+91 88263 64963",
  phoneTel: "+918826364963",
  whatsapp: "918826364963", // country code + number, no + or spaces

  address: {
    line1: "Tughlakabad Extension",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110019",
    country: "India",
  },

  // Change the timings to your real store hours
  hours: [
    { days: "Monday – Saturday", time: "11:00 AM – 9:00 PM", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "21:00" },
    { days: "Sunday", time: "12:00 PM – 8:00 PM", schemaDays: ["Sunday"], opens: "12:00", closes: "20:00" },
  ],

  // Nearby landmarks shown on the Contact page (edit as you like)
  landmarks: [
    "Nearest metro: Govindpuri (Violet Line)",
    "Close to Kalkaji, Govindpuri & Okhla",
    "Easy reach from Sangam Vihar & Badarpur",
  ],

  social: {
    instagram: "", // e.g. "https://instagram.com/arpane.collection"
    facebook: "",
  },
};

export const fullAddress = `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.pincode}`;

const mapQuery = encodeURIComponent(`${site.address.line1}, ${site.address.city}, ${site.address.state}`);

// Free Google Maps embed — no API key needed
export const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export function whatsappLink(message) {
  const text = message || `Hello ARPANÉ! I'd like to know more about your women's collection.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
