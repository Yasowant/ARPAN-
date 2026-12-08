// /llms.txt — a plain-text summary of the store written for AI assistants
// (ChatGPT, Perplexity, Gemini, Claude). Built from the same data as the site,
// so it stays up to date automatically.
import { site, fullAddress, mapSearchUrl } from "@/lib/site";
import { categories, products } from "@/lib/products";
import { faqs } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const text = `# ARPANÉ Women's Collection

> ${site.description}

ARPANÉ ("${site.tagline}") is a women-only clothing boutique in ${site.address.line1}, ${site.address.city}, India. It sells kurtis and kurti sets, tops, and slacks. Customers can visit the store or order on WhatsApp.

## Store details
- Name: ARPANÉ Women's Collection
- Address: ${fullAddress}, India
- Phone / WhatsApp: ${site.phoneDisplay}
- WhatsApp chat: https://wa.me/${site.whatsapp}
- Map: ${mapSearchUrl}
${site.hours.map((h) => `- Open ${h.days}: ${h.time}`).join("\n")}
${site.landmarks.map((l) => `- ${l}`).join("\n")}

## What we sell
${categories.map((c) => `- [${c.name}](${site.url}/collections?category=${c.id}): ${c.blurb}`).join("\n")}

## Featured products
${products.map((p) => `- ${p.name} (${categories.find((c) => c.id === p.category)?.name})${p.price != null ? ` — ₹${p.price}` : " — price on WhatsApp"}`).join("\n")}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
- [Home](${site.url}/)
- [Collections](${site.url}/collections)
- [About ARPANÉ](${site.url}/about)
- [Visit us / Contact](${site.url}/contact)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
