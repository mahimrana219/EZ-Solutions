import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "EZ Solutions — One ERP. All Industries. Seamlessly Connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Light share card (the layout that previews well on WhatsApp): logo top-left, three-line headline,
// last line in EZ Crimson. Montserrat per the brand guidelines.
const GRID = [".ddrr", "rrdd.", ".drd.", "rdrd."];

const bold = readFile(join(process.cwd(), "assets/Montserrat-Bold.ttf"));
const medium = readFile(join(process.cwd(), "assets/Montserrat-Medium.ttf"));

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 88px 84px",
          background: "linear-gradient(120deg, #ffffff 0%, #ffffff 45%, #f1f1f4 75%, #e9e9ee 100%)",
          color: "#1c1c1e",
          fontFamily: "Montserrat",
        }}
      >
        {/* logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {GRID.map((row, y) => (
              <div key={y} style={{ display: "flex", gap: 5 }}>
                {[...row].map((c, x) => (
                  <div
                    key={x}
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: 7,
                      background: c === "r" ? "#b3121f" : c === "d" ? "#1c1c1e" : "transparent",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: 8.5 }}>EZ - SOLUTIONS</div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 500, lineHeight: 1.08, letterSpacing: -2.5 }}>
          <div>One ERP.</div>
          <div>All Industries.</div>
          <div style={{ color: "#b3121f" }}>Seamlessly Connected.</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Montserrat", data: await bold, style: "normal", weight: 700 },
        { name: "Montserrat", data: await medium, style: "normal", weight: 500 },
      ],
    },
  );
}
