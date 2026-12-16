import { ImageResponse } from "next/og";

export const alt = "EZ Solutions — One ERP. All Industries. Seamlessly Connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GRID = [".ddrr", "rrdd.", ".drd.", "rdrd."];

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 15%, #e6ecf5, #fafaf8 55%)",
          color: "#0f172a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {GRID.map((row, y) => (
              <div key={y} style={{ display: "flex", gap: 6 }}>
                {[...row].map((c, x) => (
                  <div
                    key={x}
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 7,
                      background: c === "r" ? "#d41f42" : c === "d" ? "#0f172a" : "transparent",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 30, letterSpacing: 8, fontWeight: 700 }}>EZ - SOLUTIONS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <div>One ERP.</div>
          <div>All Industries.</div>
          <div style={{ color: "#d41f42" }}>Seamlessly Connected.</div>
        </div>
      </div>
    ),
    size,
  );
}
