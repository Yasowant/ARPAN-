import { site } from "@/lib/site";
import { categories } from "@/lib/products";

export default function sitemap() {
  const now = new Date();
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/collections", priority: 0.9, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/llms.txt", priority: 0.3, changeFrequency: "monthly" },
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...categories.map((c) => ({ url: `${site.url}/collections?category=${c.id}`, lastModified: now, changeFrequency: "weekly", priority: 0.7 })),
  ];
}
