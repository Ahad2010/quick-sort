import { CONTACT_EMAIL, SITE_NAME } from "@/config/site";

/**
 * POST /api/contact - sends the contact form to the owner's inbox through
 * Resend (owner-approved exception to "no API routes", 2026-12-13; see
 * docs/DECISIONS.md). The message itself is never stored or logged - it
 * goes straight to Resend and on to the inbox. Only generic failure
 * reasons (honeypot tripped, missing env var, Resend status code, fetch
 * error) are logged, never the sender's name, email or message text.
 *
 * Vercel environment variables:
 * - RESEND_API_KEY      (required) from resend.com -> API Keys
 * - CONTACT_TO_EMAIL    (optional) where messages go; defaults to the site's contact address
 * - CONTACT_FROM_EMAIL  (optional) a sender on a domain verified in Resend, e.g.
 *                       "Quick Sort <hello@quicksort.site>". Until the domain is
 *                       verified, Resend's test sender is used, which can only
 *                       deliver to the email address of the Resend account.
 */
export const runtime = "nodejs";

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort flood guard per server instance: 5 messages / 10 minutes / IP.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: "Something went wrong reading the form. Please try again." });
  }

  // Bots fill the hidden "company" field; people never see it.
  if (typeof data.company === "string" && data.company.trim()) {
    console.warn("[contact] honeypot triggered, message not sent");
    return json(200, { ok: true });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const firstName = str(data.firstName).slice(0, LIMITS.name);
  const lastName = str(data.lastName).slice(0, LIMITS.name);
  const email = str(data.email);
  const message = str(data.message);

  if (!firstName) return json(400, { field: "firstName", error: "Please enter your first name." });
  if (!email || email.length > LIMITS.email || !EMAIL_RE.test(email))
    return json(400, { field: "email", error: "Please enter a valid email address." });
  if (message.length < 10) return json(400, { field: "message", error: "Please write a little more (at least 10 characters)." });
  if (message.length > LIMITS.message)
    return json(400, { field: "message", error: `Please keep the message under ${LIMITS.message} characters.` });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return json(429, { error: "Too many messages in a short time. Please try again in a few minutes." });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set - message not sent");
    return json(503, { error: "The contact form isn't set up yet.", fallback: true });
  }

  const name = [firstName, lastName].filter(Boolean).join(" ");
  const html = `
    <h2 style="margin:0 0 12px">New message from the ${SITE_NAME} contact form</h2>
    <p><strong>Name:</strong> ${escape(name)}<br/><strong>Email:</strong> ${escape(email)}</p>
    <p style="white-space:pre-wrap">${escape(message)}</p>`;
  const text = `New message from the ${SITE_NAME} contact form\n\nName: ${name}\nEmail: ${email}\n\n${message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `${SITE_NAME} <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL],
        reply_to: email,
        subject: `Contact form: ${name}`.slice(0, 150),
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error(`[contact] Resend rejected the email, status ${res.status}`);
      return json(502, { error: "We couldn't send your message right now.", fallback: true });
    }
    const sent = (await res.json().catch(() => null)) as { id?: string } | null;
    if (!sent?.id) {
      console.error("[contact] Resend accepted the request but returned no message id");
      return json(502, { error: "We couldn't send your message right now.", fallback: true });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error("[contact] request to Resend failed:", err instanceof Error ? err.message : "unknown error");
    return json(502, { error: "We couldn't send your message right now.", fallback: true });
  }
}
