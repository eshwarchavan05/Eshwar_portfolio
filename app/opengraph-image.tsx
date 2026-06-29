import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

// Generated at build time - replaces the /og-image.png that was referenced but never added
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a0a0b",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#a1a1aa", letterSpacing: 4, textTransform: "uppercase" }}>
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#d4d4d8", marginTop: 12 }}>{profile.role}</div>
        </div>
        <div style={{ fontSize: 26, color: "#71717a" }}>github.com/eshwarchavan05</div>
      </div>
    ),
    size
  );
}
