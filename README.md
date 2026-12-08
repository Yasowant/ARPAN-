# ARPANÉ — Women's Collection website

*Elegance Made Beautiful*

A Next.js 15 (App Router) website for the ARPANÉ women's boutique in Tughlakabad Extension, New Delhi.

## Features
- Custom **ARPANÉ logo**: a lotus (the "arpan", an offering) above the letter A in a gold ring. It's at `public/logo.svg` (full logo) and `app/icon.svg` (favicon).
- **WhatsApp ordering everywhere** (+91 88263 64963):
  - a floating chat button with quick messages
  - an "Enquire on WhatsApp" button on every product, with the product name pre-filled
  - a contact form that sends the message on WhatsApp
- **Google Map** for Tughlakabad Extension, New Delhi, with Get Directions, nearby landmarks and store hours.
- Pages: Home, Collections, About, Visit Us.
- **Collections**: 42 kurtis, tops and slacks. Each has several photos with clickable thumbnails and a Quick View popup with size selection. Filters cover price range (slider and quick ranges), size, colour, fabric and on-sale, plus sorting and search.
- Responsive and mobile-first, with SEO metadata and LocalBusiness structured data.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Edit your details
| What | File |
|---|---|
| Phone, WhatsApp, address, store hours, landmarks | `lib/site.js` |
| Products, categories, prices, photos (Unsplash links by default) | `lib/products.js` |
| Colours and fonts | `app/globals.css` (`:root` variables) |

### Product photos
The site ships with free-to-use Unsplash photos of kurtis, tops and slacks. To use your own shop photos instead:
1. Put the photos in `public/products/` (for example `banarasi-red.jpg`).
2. In `lib/products.js`, set `image: "/products/banarasi-red.jpg"` on that product.
3. Prices in `lib/products.js` are **sample prices**: change `price` to your real price. Add `mrp` to show a crossed-out price and a % off badge. Set `price: null` to show "Price on WhatsApp".
4. A product can have several photos: `images: gallery("photo1", "photo2")`, or your own files: `images: ["/products/a.jpg", "/products/b.jpg"]`.

### Exact map pin
The map currently searches for "Tughlakabad Extension, New Delhi". For the exact shop pin, open your shop on Google Maps, choose **Share → Embed a map**, copy the `src` URL and paste it as `mapEmbedUrl` in `lib/site.js`.

## Deploy
Push the project to GitHub and import it on **vercel.com**. It deploys with no extra settings.

## SEO & AI search
- **Set your domain:** change `url` in `lib/site.js` (or set `NEXT_PUBLIC_SITE_URL` on Vercel). Canonical links, sitemap and structured data all use it.
- **Google Search Console:** add the site, choose the *HTML tag* method, paste the code into `googleVerification` in `lib/site.js`, deploy, then submit `/sitemap.xml`.
- Built in: `/sitemap.xml`, `/robots.txt` (allows Google, Bing and AI crawlers like ChatGPT, Perplexity, Gemini, Claude), `/llms.txt` (plain-text store summary for AI assistants), share image `/opengraph-image`, and schema.org data (ClothingStore, opening hours, FAQ, product list, breadcrumbs).
- **FAQs** on the home page live in `lib/seo.jsx` — keep answers accurate; AI assistants quote them.
- **Google Business Profile** matters most for "kurti shop near me" searches: create one at business.google.com with the same name, address, phone and hours as the site, add real shop photos, and ask customers for reviews.
