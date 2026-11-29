import { ImageResponse } from "next/og";

export const alt = "Anais Fellahi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0E0A13 0%, #2A1F4A 100%)",
          color: "#ECEAF2",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#B8A3F0", letterSpacing: 4 }}>
          PORTFOLIO
        </div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 700, marginTop: 24 }}>
          Anais Fellahi
        </div>
        <div style={{ display: "flex", fontSize: 40, color: "#E6E0F0", marginTop: 24 }}>
          Information systems engineer & full-stack developer
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#C9A58A", marginTop: 48 }}>
          FR · EN
        </div>
      </div>
    ),
    size,
  );
}