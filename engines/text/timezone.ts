/**
 * A curated list of countries/cities with their IANA time zone, used by the
 * World Clock / Time Zone Comparison tool. Covers every populated continent
 * so any major country can be compared - not the full ~400-zone IANA list,
 * which would be unusable as a plain dropdown.
 */
export const TIMEZONE_COUNTRIES = [
  { name: "Pakistan (Karachi, Lahore, Islamabad)", timeZone: "Asia/Karachi" },
  { name: "India (Delhi, Mumbai)", timeZone: "Asia/Kolkata" },
  { name: "Bangladesh (Dhaka)", timeZone: "Asia/Dhaka" },
  { name: "Sri Lanka (Colombo)", timeZone: "Asia/Colombo" },
  { name: "Afghanistan (Kabul)", timeZone: "Asia/Kabul" },
  { name: "Nepal (Kathmandu)", timeZone: "Asia/Kathmandu" },
  { name: "United Arab Emirates (Dubai)", timeZone: "Asia/Dubai" },
  { name: "Saudi Arabia (Riyadh)", timeZone: "Asia/Riyadh" },
  { name: "Qatar (Doha)", timeZone: "Asia/Qatar" },
  { name: "Kuwait (Kuwait City)", timeZone: "Asia/Kuwait" },
  { name: "Turkey (Istanbul)", timeZone: "Europe/Istanbul" },
  { name: "Iran (Tehran)", timeZone: "Asia/Tehran" },
  { name: "Iraq (Baghdad)", timeZone: "Asia/Baghdad" },
  { name: "China (Beijing, Shanghai)", timeZone: "Asia/Shanghai" },
  { name: "Japan (Tokyo)", timeZone: "Asia/Tokyo" },
  { name: "South Korea (Seoul)", timeZone: "Asia/Seoul" },
  { name: "Singapore", timeZone: "Asia/Singapore" },
  { name: "Malaysia (Kuala Lumpur)", timeZone: "Asia/Kuala_Lumpur" },
  { name: "Indonesia (Jakarta)", timeZone: "Asia/Jakarta" },
  { name: "Thailand (Bangkok)", timeZone: "Asia/Bangkok" },
  { name: "Vietnam (Hanoi)", timeZone: "Asia/Ho_Chi_Minh" },
  { name: "Philippines (Manila)", timeZone: "Asia/Manila" },
  { name: "Hong Kong", timeZone: "Asia/Hong_Kong" },
  { name: "United Kingdom (London)", timeZone: "Europe/London" },
  { name: "Ireland (Dublin)", timeZone: "Europe/Dublin" },
  { name: "France (Paris)", timeZone: "Europe/Paris" },
  { name: "Germany (Berlin)", timeZone: "Europe/Berlin" },
  { name: "Spain (Madrid)", timeZone: "Europe/Madrid" },
  { name: "Italy (Rome)", timeZone: "Europe/Rome" },
  { name: "Netherlands (Amsterdam)", timeZone: "Europe/Amsterdam" },
  { name: "Switzerland (Zurich)", timeZone: "Europe/Zurich" },
  { name: "Sweden (Stockholm)", timeZone: "Europe/Stockholm" },
  { name: "Russia (Moscow)", timeZone: "Europe/Moscow" },
  { name: "Greece (Athens)", timeZone: "Europe/Athens" },
  { name: "Poland (Warsaw)", timeZone: "Europe/Warsaw" },
  { name: "Portugal (Lisbon)", timeZone: "Europe/Lisbon" },
  { name: "Egypt (Cairo)", timeZone: "Africa/Cairo" },
  { name: "Nigeria (Lagos)", timeZone: "Africa/Lagos" },
  { name: "South Africa (Johannesburg)", timeZone: "Africa/Johannesburg" },
  { name: "Kenya (Nairobi)", timeZone: "Africa/Nairobi" },
  { name: "Morocco (Casablanca)", timeZone: "Africa/Casablanca" },
  { name: "USA - Eastern (New York)", timeZone: "America/New_York" },
  { name: "USA - Central (Chicago)", timeZone: "America/Chicago" },
  { name: "USA - Mountain (Denver)", timeZone: "America/Denver" },
  { name: "USA - Pacific (Los Angeles)", timeZone: "America/Los_Angeles" },
  { name: "Canada (Toronto)", timeZone: "America/Toronto" },
  { name: "Canada (Vancouver)", timeZone: "America/Vancouver" },
  { name: "Mexico (Mexico City)", timeZone: "America/Mexico_City" },
  { name: "Brazil (Sao Paulo)", timeZone: "America/Sao_Paulo" },
  { name: "Argentina (Buenos Aires)", timeZone: "America/Argentina/Buenos_Aires" },
  { name: "Chile (Santiago)", timeZone: "America/Santiago" },
  { name: "Australia (Sydney)", timeZone: "Australia/Sydney" },
  { name: "Australia (Perth)", timeZone: "Australia/Perth" },
  { name: "New Zealand (Auckland)", timeZone: "Pacific/Auckland" },
] as const;

export type TimezoneCountry = (typeof TIMEZONE_COUNTRIES)[number];

/** The UTC offset of a time zone at a given instant, in minutes - handles
    DST automatically since it's computed from the actual instant, not a
    fixed table. */
export function getOffsetMinutes(timeZone: string, date: Date): number {
  const utcDate = new Date(date.toLocaleString("en-US", { timeZone: "UTC" }));
  const tzDate = new Date(date.toLocaleString("en-US", { timeZone }));
  return Math.round((tzDate.getTime() - utcDate.getTime()) / 60000);
}

/** "3h 30m ahead of", "5h behind", or "Same time as" - diffMinutes is (other - base). */
export function formatOffsetDiff(diffMinutes: number): string {
  if (diffMinutes === 0) return "Same time as";
  const direction = diffMinutes > 0 ? "ahead of" : "behind";
  const abs = Math.abs(diffMinutes);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  const parts = [hours > 0 ? `${hours}h` : null, minutes > 0 ? `${minutes}m` : null].filter(Boolean);
  return `${parts.join(" ")} ${direction}`;
}

export function formatZonedTime(timeZone: string, date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}
