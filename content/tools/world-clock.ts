import type { ToolContent } from "./types";

const content: ToolContent = {
  slug: "world-clock",
  title: "World Clock - Time Zone Comparison vs Pakistan | Quick Sort",
  metaDescription:
    "Compare Pakistan time with any country in the world. See live local times and how many hours ahead or behind each country is, free, right in your browser.",
  h1: "World Clock - Time Zone Comparison",
  intro:
    "Compare Pakistan time with any other country's time, live. Add as many countries as you like and see each one's current time and how far ahead or behind it is from Pakistan.",
  quickAnswer:
    "Pakistan time is always shown first. Pick any country from the dropdown and press Add to see its live local time next to Pakistan's, along with how many hours (and minutes) ahead or behind it is right now. Remove a country any time with its X button. Everything updates live in your browser - nothing is uploaded or sent anywhere.",
  howTo: [
    "Pakistan's current time is shown automatically at the top.",
    "Choose a country from the dropdown list and click \"Add\" to compare its time with Pakistan.",
    "Each added country shows its live local time and how many hours ahead or behind Pakistan it is.",
    "Click the X on any country to remove it from the comparison.",
  ],
  features: [
    "Runs fully in your browser - nothing is uploaded or sent to a server.",
    "Pakistan time is always shown as the fixed comparison point.",
    "Add or remove any number of countries from a full world list.",
    "Every clock updates live, every second, and correctly accounts for daylight saving time.",
    "Shows the exact hours-and-minutes difference, so you know instantly if a country is ahead or behind.",
  ],
  limits: [
    "Offsets are calculated from your device's own clock, so they are only as accurate as your device's time setting.",
    "Large countries spanning multiple time zones (like the US or Russia) are shown using one representative city's zone.",
  ],
  guideSections: [
    {
      heading: "Why compare time zones against Pakistan",
      paragraphs: [
        "If you work with clients, family, or teams in other countries, knowing the time difference from Pakistan saves you from guessing or doing manual math every time. This tool keeps Pakistan time fixed at the top and shows every other country's time and offset next to it, so you always know what time it is for the other side before you call, message, or schedule a meeting.",
      ],
    },
    {
      heading: "How the offset is calculated",
      paragraphs: [
        "The difference shown for each country is computed from the real, current UTC offset of both Pakistan and that country at this exact moment - not a fixed, hard-coded number. This matters because many countries observe daylight saving time for part of the year, which shifts their offset from Pakistan by an extra hour during those months. Since the calculation always uses the live offset, it stays correct even as countries move in and out of daylight saving.",
      ],
    },
    {
      heading: "Adding and comparing multiple countries",
      paragraphs: [
        "You're not limited to one comparison - add every country you regularly deal with, and they'll all keep ticking live together. This is useful for planning a call across several time zones at once, since you can see every participant's local time side by side instead of converting one at a time.",
      ],
    },
  ],
  faq: [
    {
      question: "Does this tool send my location or device time anywhere?",
      answer:
        "No. All times are calculated using your browser's own built-in time zone data and your device's clock. Nothing is uploaded, logged, or sent to a server.",
    },
    {
      question: "Why is Pakistan time always shown first?",
      answer:
        "This tool is built around comparing any country's time against Pakistan time, so Pakistan is kept as the fixed reference point at the top, with every other country's offset calculated relative to it.",
    },
    {
      question: "Does it account for daylight saving time?",
      answer:
        "Yes. The offset for each country is recalculated from the live current time, so it automatically reflects daylight saving changes rather than using a fixed, outdated offset.",
    },
    {
      question: "Can I compare two other countries, not just against Pakistan?",
      answer:
        "This tool is focused on comparing countries against Pakistan time. You can still see every added country's own local time clearly, side by side, even if the headline offset is shown against Pakistan.",
    },
    {
      question: "How many countries can I add at once?",
      answer:
        "You can add as many as you like from the list - there's no fixed limit, so you can build a full comparison for every country or team you deal with regularly.",
    },
  ],
};

export default content;
