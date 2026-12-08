import { site } from "@/lib/site";

// Search engines and AI assistants are all welcome — being crawled by
// ChatGPT, Perplexity, Gemini and Claude is how ARPANÉ shows up in AI answers.
const aiBots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",   // OpenAI / ChatGPT
  "PerplexityBot", "Perplexity-User",          // Perplexity
  "Google-Extended",                           // Gemini
  "ClaudeBot", "Claude-SearchBot", "Claude-User", // Claude
  "Applebot", "Applebot-Extended",             // Apple / Siri
  "Bingbot", "DuckAssistBot", "Amazonbot", "meta-externalagent",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
