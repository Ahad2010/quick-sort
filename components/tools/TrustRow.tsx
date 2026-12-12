import { Gift, ShieldCheck, Zap } from "lucide-react";

const ITEMS = [
  {
    icon: ShieldCheck,
    text: "Your files stay on your device - nothing is uploaded.",
  },
  {
    icon: Zap,
    text: "No upload wait - the conversion starts right away.",
  },
  {
    icon: Gift,
    text: "Free to use, no sign-up needed.",
  },
];

export default function TrustRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {ITEMS.map(({ icon: Icon, text }) => (
        <div
          key={text}
          className="flex items-center gap-3 rounded-2xl border border-border-decorative bg-surface p-4"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm text-ink">{text}</p>
        </div>
      ))}
    </div>
  );
}
