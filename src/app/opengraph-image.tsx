import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px",
          background:
            "radial-gradient(circle at top, rgba(93,226,191,0.24), transparent 28%), linear-gradient(180deg, #07111b 0%, #04070d 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.62)",
          }}
        >
          Backlink Generator
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>Agency-grade backlink growth</div>
          <div style={{ fontSize: 32, color: "rgba(255,255,255,0.72)", maxWidth: 920 }}>
            Generate qualified backlink opportunities, enrich contacts, and launch outreach from one command center.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <span style={{ color: "#c4ff6e" }}>White-hat prospecting</span>
          <span style={{ color: "#5de2bf" }}>Connected inbox workflows</span>
          <span style={{ color: "#ef9f67" }}>Client-ready reporting</span>
        </div>
      </div>
    ),
    size,
  );
}
