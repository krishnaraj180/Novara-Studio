import { ImageResponse } from "next/og";

export const alt = "NOVARA Studio - Design beyond the ordinary";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#101014",
        color: "#F7F7F2",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        width: "100%",
        height: "100%",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#C5F36B",
          fontSize: 28,
          letterSpacing: 2,
        }}
      >
        NOVARA®
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 86,
            lineHeight: 0.95,
            letterSpacing: -5,
          }}
        >
          <span>Design beyond</span>
          <span style={{ color: "#C5F36B" }}>the ordinary.</span>
        </div>
        <div style={{ display: "flex", color: "#92929D", fontSize: 24 }}>
          Creative design &amp; digital experiences
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #2C2C34",
          color: "#92929D",
          fontSize: 18,
          paddingTop: 22,
        }}
      >
        Independent digital design studio
      </div>
    </div>,
    { ...size },
  );
}
