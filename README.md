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
- Pages: Home, Collections (category filter and search), About, Visit Us.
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
3. To show a price, set `price: 2499`. If you leave it as `null`, the site shows "Price on WhatsApp".

### Exact map pin
The map currently searches for "Tughlakabad Extension, New Delhi". For the exact shop pin, open your shop on Google Maps, choose **Share → Embed a map**, copy the `src` URL and paste it as `mapEmbedUrl` in `lib/site.js`.

## Deploy
Push the project to GitHub and import it on **vercel.com**. It deploys with no extra settings.
