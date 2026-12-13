import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/**
 * Shared Open Graph / social share card (1200x630), rendered once at build
 * time with next/og. Colours are the design tokens from app/globals.css
 * (CSS variables don't exist inside the image renderer, so the token values
 * are repeated here). Fonts: Plus Jakarta Sans + Inter, self-hosted from
 * @fontsource (OFL), like the rest of the site.
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const T = {
  ink: "#1F2427",
  primary: "#D7262B",
  white: "#FFFFFF",
  pdf: "#D7262B",
  image: "#7C3AED",
  document: "#2563EB",
  utilities: "#15803D",
} as const;

export type OgAccent = keyof Pick<typeof T, "pdf" | "image" | "document" | "utilities" | "primary">;

let assets: Promise<{ fonts: { name: string; data: Buffer; weight: 500 | 700 | 800; style: "normal" }[]; logo: string }> | null = null;
function loadAssets() {
  assets ??= (async () => {
    // Literal paths (not built from variables) so the bundler traces exactly these files.
    const [j800, j700, i500, logo] = await Promise.all([
      readFile(path.join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff")),
      readFile(path.join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff")),
      readFile(path.join(process.cwd(), "node_modules/@fontsource/inter/files/inter-latin-500-normal.woff")),
      readFile(path.join(process.cwd(), "public/logo/icon.png")),
    ]);
    return {
      fonts: [
        { name: "Jakarta", data: j800, weight: 800 as const, style: "normal" as const },
        { name: "Jakarta", data: j700, weight: 700 as const, style: "normal" as const },
        { name: "Inter", data: i500, weight: 500 as const, style: "normal" as const },
      ],
      logo: `data:image/png;base64,${logo.toString("base64")}`,
    };
  })();
  return assets;
}

export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  accent = "primary",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent?: OgAccent;
}) {
  const { fonts, logo } = await loadAssets();
  const color = T[accent];
  const titleSize = title.length > 26 ? 76 : title.length > 16 ? 92 : 112;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: T.ink,
          backgroundImage: `radial-gradient(circle at 92% 110%, ${color}99 0%, transparent 45%), radial-gradient(circle at 0% 0%, ${T.primary}40 0%, transparent 40%), radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)`,
          backgroundSize: "100% 100%, 100% 100%, 28px 28px",
          color: T.white,
          fontFamily: "Inter",
        }}
      >
        {/* top: brand + domain */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                width: 72,
                height: 72,
                borderRadius: 20,
                backgroundColor: T.white,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
              <img src={logo} width={50} height={51} alt="" />
            </div>
            <div style={{ display: "flex", fontFamily: "Jakarta", fontWeight: 800, fontSize: 38, letterSpacing: -0.5 }}>
              <span>Quick</span>
              <span style={{ color: T.primary, marginLeft: 10 }}>Sort</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.18)",
              backgroundColor: "rgba(255,255,255,0.06)",
              fontSize: 24,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            quicksort.site
          </div>
        </div>

        {/* middle: what this page is */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, fontFamily: "Jakarta", fontWeight: 700, color: "rgba(255,255,255,0.75)", textTransform: "uppercase", letterSpacing: 3 }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, backgroundColor: color }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", marginTop: 14, fontFamily: "Jakarta", fontWeight: 800, fontSize: titleSize, lineHeight: 1.02, letterSpacing: -3 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 20, maxWidth: 940, fontSize: 30, lineHeight: 1.35, color: "rgba(255,255,255,0.72)" }}>
            {subtitle}
          </div>
        </div>

        {/* bottom: the promises */}
        <div style={{ display: "flex", gap: 14 }}>
          {["Free", "No upload", "No sign-up", "No watermark"].map((text) => (
            <div
              key={text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 20px 10px 12px",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: 22,
                fontFamily: "Jakarta",
                fontWeight: 700,
              }}
            >
              <div style={{ display: "flex", width: 28, height: 28, borderRadius: 14, backgroundColor: T.utilities, alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              {text}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
