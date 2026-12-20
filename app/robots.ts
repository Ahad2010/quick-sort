import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, absoluteUrl } from "@/config/site";

export const dynamic = "force-static";

/**
 * Search and answer crawlers: they decide whether this site appears in
 * search results or gets cited in a chat answer, as distinct from a
 * training crawler (TRAINING_BOTS below). Both lists are named
 * explicitly, even though the general "*" rule already allows everyone,
 * so a later, narrower rule (e.g. blocking some other bot) can't
 * accidentally catch one of these too. Sources, checked 2026-12-14:
 * - OpenAI: https://developers.openai.com/api/docs/bots (OAI-SearchBot,
 *   ChatGPT-User)
 * - Anthropic: https://support.claude.com/en/articles/8896518
 *   (Claude-User, Claude-SearchBot)
 * - Perplexity: https://docs.perplexity.ai/docs/perplexitybot
 *   (PerplexityBot, Perplexity-User)
 * - Google: Googlebot and GoogleOther already match the default "*" rule.
 * - Microsoft: Bingbot documentation (bing.com/bingbot.htm) - also feeds
 *   Copilot answers.
 * - Apple: https://support.apple.com/119829 (Applebot) - also feeds Siri,
 *   Spotlight and Safari search.
 * - Amazon: https://developer.amazon.com/amazonbot (Amzn-SearchBot,
 *   Amzn-User - Amazon's own docs say Amzn-SearchBot is not used for AI
 *   training, unlike Amazonbot itself, which is in TRAINING_BOTS below).
 * - Mistral: https://docs.mistral.ai/robots (MistralAI-User - the docs
 *   say it is not used to crawl the web or train models; that's
 *   MistralAI-Training, in TRAINING_BOTS below).
 * - DuckDuckGo: https://duckduckgo.com/duckduckgo-help-pages (DuckAssistBot
 *   - the bot behind AI-assisted answers).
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
  "Amzn-SearchBot",
  "Amzn-User",
  "MistralAI-User",
  "DuckAssistBot",
];

/**
 * Training crawlers - allowed the same way once indexing is on (the
 * owner decided 2026-12-14 to allow these too, rather than opt out).
 * Sources, checked 2026-12-14: GPTBot (OpenAI), ClaudeBot (Anthropic),
 * Google-Extended (Google, a usage token rather than a crawler),
 * Applebot-Extended (Apple), Meta-ExternalAgent
 * (https://developers.facebook.com/docs/sharing/webmasters/crawler),
 * MistralAI-Training (https://docs.mistral.ai/robots), CCBot
 * (https://commoncrawl.org/ccbot) and Amazonbot
 * (https://developer.amazon.com/amazonbot - Amazon's own docs say it
 * "may be used to train Amazon AI models"). xAI/Grok is deliberately
 * left out: no official crawler-name documentation was found for it as
 * of this check.
 */
const TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "MistralAI-Training",
  "CCBot",
  "Amazonbot",
];

/**
 * /robots.txt - open by default (NEXT_PUBLIC_ALLOW_INDEXING defaults to
 * allowed; see config/site.ts). Named AI/answer-engine and training bots
 * always get their own explicit "allow" rule, even on the rare deploy where
 * NEXT_PUBLIC_ALLOW_INDEXING is deliberately set to "false" (e.g. a preview
 * environment) - general indexing can be turned off without silently
 * blocking every AI crawler along with it (docs/SEO-AUDIT.md, AEO finding).
 */
export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");
  const namedBotRules = [...SEARCH_AND_ANSWER_BOTS, ...TRAINING_BOTS].map((userAgent) => ({
    userAgent,
    allow: "/",
    disallow: "/api/",
  }));
  const generalRule = ALLOW_INDEXING
    ? { userAgent: "*", allow: "/", disallow: "/api/" }
    : { userAgent: "*", disallow: "/" };
  return { rules: [generalRule, ...namedBotRules], sitemap };
}
