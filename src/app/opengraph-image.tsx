import { ImageResponse } from "next/og";

export const alt = "EZ Solutions — One ERP. All Industries. Seamlessly Connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand guidelines: on dark, Signal Red + Cloud dots on Night.
const GRID = [".ddrr", "rrdd.", ".drd.", "rdrd."];

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 88px",
          background: "radial-gradient(circle at 18% 50%, #2a1215, #141416 55%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {GRID.map((row, y) => (
            <div key={y} style={{ display: "flex", gap: 16 }}>
              {[...row].map((c, x) => (
                <div
                  key={x}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    background: c === "r" ? "#e0303b" : c === "d" ? "#f4f4f5" : "transparent",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: 15 }}>EZ - SOLUTIONS</div>
          <div style={{ marginTop: 14, fontSize: 18, letterSpacing: 5, color: "#a1a1a6" }}>WHERE IDEAS FLOW AND BUSINESSES GROW</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 44, fontSize: 52, fontWeight: 700, lineHeight: 1.1 }}>
            <div>One ERP. All Industries.</div>
            <div style={{ color: "#e0303b" }}>Seamlessly Connected.</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
