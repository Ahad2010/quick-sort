import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

/**
 * Search and answer crawlers: they decide whether this site appears in
 * search results or gets cited in a chat answer, as distinct from a
 * training crawler (see TRAINING_BOTS below, left alone until the owner
 * decides). Sources, checked 2026-12-14:
 * - OpenAI: https://developers.openai.com/api/docs/bots (OAI-SearchBot,
 *   ChatGPT-User)
 * - Anthropic: https://support.claude.com/en/articles/8896518
 *   (Claude-User, Claude-SearchBot)
 * - Perplexity: https://docs.perplexity.ai/docs/perplexitybot
 *   (PerplexityBot, Perplexity-User)
 * - Google: Googlebot and GoogleOther already match the default "*" rule
 *   below; listed again here only so intent is explicit.
 * - Microsoft: Bingbot documentation (bing.com/bingbot.htm) - also feeds
 *   Copilot answers.
 * - Apple: https://support.apple.com/119829 (Applebot) - also feeds Siri,
 *   Spotlight and Safari search.
 * None of these need a rule of their own while the "*" group already
 * allows everything: they're named explicitly so a later, narrower rule
 * (e.g. blocking some other bot) can't accidentally catch them too.
 */
const SEARCH_AND_ANSWER_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Googlebot",
  "GoogleOther",
  "Bingbot",
  "Applebot",
];

/**
 * Training crawlers - deliberately left alone (neither allowed nor
 * disallowed here, so they just follow the "*" rule) until the owner
 * decides whether to opt out of AI training. Sources, checked
 * 2026-12-14: GPTBot (OpenAI), ClaudeBot (Anthropic), Google-Extended
 * (Google, a usage token rather than a crawler) and Applebot-Extended
 * (Apple). See docs/DECISIONS.md for the owner's decision once made.
 */

/** /robots.txt - closed until launch (NEXT_PUBLIC_ALLOW_INDEXING=true), then open with the sitemap. */
export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");
  if (!ALLOW_INDEXING) return { rules: { userAgent: "*", disallow: "/" }, sitemap };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...SEARCH_AND_ANSWER_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
    ],
    sitemap,
  };
}
