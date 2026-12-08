import { MetadataRoute } from "next"

const privatePaths = ["/api/", "/admin/", "/private/", "/cdn-cgi/"]

function allowPublic(userAgent: string) {
  return {
    userAgent,
    allow: "/",
    disallow: privatePaths,
  }
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      allowPublic("*"),

      // Search engines. A named group replaces the * group, so the private
      // paths have to be repeated here or Google and Bing will crawl them.
      allowPublic("Googlebot"),
      allowPublic("Googlebot-Image"),
      allowPublic("Bingbot"),
      allowPublic("Slurp"),
      allowPublic("DuckDuckBot"),

      // AI / LLM crawlers. Public pages stay available for AI search.
      allowPublic("OAI-SearchBot"),
      allowPublic("OAI-AdsBot"),
      allowPublic("GPTBot"),
      allowPublic("ChatGPT-User"),
      allowPublic("ClaudeBot"),
      allowPublic("Claude-SearchBot"),
      allowPublic("Perplexity-User"),
      allowPublic("PerplexityBot"),
      allowPublic("Google-Extended"),
      allowPublic("Applebot-Extended"),
      allowPublic("CCBot"),

      // SEO crawlers the team uses (Ahrefs and Semrush site audits).
      allowPublic("AhrefsBot"),
      allowPublic("SemrushBot"),

      // High-volume crawlers that bring no search or AI-answer traffic. Each of
      // their requests to an uncached page is a Vercel ISR read, so they are
      // blocked (see docs/VERCEL_USAGE.md). Bots that ignore robots.txt need a
      // Vercel Firewall rule instead.
      ...["MJ12bot", "DotBot", "Bytespider", "PetalBot", "BLEXBot", "DataForSeoBot", "Barkrowler", "SeekportBot"].map((userAgent) => ({
        userAgent,
        disallow: "/",
      })),
    ],
    sitemap: ["https://www.theaucorp.com/sitemap.xml", "https://www.theaucorp.com/feeds/sitemap.xml"],
  }
}
