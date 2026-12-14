import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { hero } from "@/lib/content/home";

/**
 * The share card behind every opengraph-image route: the wordmark, a Source
 * Serif 4 statement, and a ruled footer with the firm's standing. Route
 * files keep their own literal `alt`, `size`, `contentType` and `dynamic`
 * exports; this module only draws.
 */
export const ogSize = { width: 1200, height: 630 };

// Brand hexes (the OG renderer cannot read CSS variables). See DESIGN.md.
const PAPER = "#F8F6F1";
const INK = "#17181C";
const FG_2 = "#44464D";
const FG_3 = "#64656C";
const RULE = "#B5AC9E";
const CLARET = "#7A2331";

const font = (file: string) => readFile(join(process.cwd(), "app/fonts/og", file));

export type OgCard = {
  /** Small label at the top right. */
  eyebrow: string;
  /** The statement, one entry per line. */
  lines: readonly string[];
  /** Items on the footer rule. Defaults to the hero credentials. */
  footer?: readonly string[];
};

/**
 * Size the statement to the card: 104px for the home line, smaller when a
 * line runs long or there are three lines. Source Serif 4 averages about
 * 0.44em per character, and the text column is 1040px wide.
 */
function statementSize(lines: readonly string[]) {
  const longest = Math.max(...lines.map((l) => l.length));
  const byWidth = Math.floor(1000 / (0.44 * longest));
  const byHeight = lines.length > 2 ? 84 : 104;
  return Math.min(byWidth, byHeight);
}

export async function renderOgCard({ eyebrow, lines, footer = hero.credentials }: OgCard) {
  const [serif, sans, sansMedium] = await Promise.all([
    font("SourceSerif4-Regular.woff"),
    font("LibreFranklin-Regular.woff"),
    font("LibreFranklin-Medium.woff"),
  ]);

  const size = statementSize(lines);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px 60px",
          background: PAPER,
          color: INK,
        }}
      >
        {/* Masthead */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", fontFamily: "Source Serif", fontSize: 46, letterSpacing: -0.5 }}>
              {site.shortName}
            </div>
            <div style={{ display: "flex", width: 1, height: 30, background: RULE, marginLeft: 20, marginRight: 20 }} />
            <div
              style={{
                display: "flex",
                fontFamily: "Libre Franklin",
                fontWeight: 500,
                fontSize: 17,
                letterSpacing: 3.6,
                color: FG_2,
              }}
            >
              SOLUTIONS
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontFamily: "Libre Franklin", fontSize: 22, color: FG_2 }}>
            <div style={{ display: "flex", width: 36, height: 1, background: CLARET, marginRight: 16 }} />
            {eyebrow}
          </div>
        </div>

        {/* The statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Source Serif",
            fontSize: size,
            lineHeight: 1.06,
            letterSpacing: -size / 50,
          }}
        >
          {lines.map((line) => (
            <div key={line} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>

        {/* Footer rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${RULE}`,
            paddingTop: 22,
            fontFamily: "Libre Franklin",
            fontSize: 21,
            color: FG_2,
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            {footer.map((c, i) => (
              <div key={c} style={{ display: "flex", gap: 14 }}>
                {i > 0 && <span style={{ color: FG_3 }}>·</span>}
                <span>{c}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexShrink: 0, color: CLARET, fontWeight: 500 }}>{new URL(site.url).host}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Source Serif", data: serif, weight: 400, style: "normal" },
        { name: "Libre Franklin", data: sans, weight: 400, style: "normal" },
        { name: "Libre Franklin", data: sansMedium, weight: 500, style: "normal" },
      ],
    },
  );
}
