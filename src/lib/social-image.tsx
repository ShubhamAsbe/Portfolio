import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const socialImageSize = { width: 1200, height: 630 };

/** Link preview image, shared by the home page and the project pages. */
export function createSocialImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#eceff1",
          backgroundColor: "#0b0d10",
          backgroundImage: "radial-gradient(circle at 90% 0%, #1d3a36 0%, #0b0d10 55%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#8fd0c4" }}>{profile.name}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 32, lineHeight: 1.4, color: "#9ea8b1", maxWidth: 980 }}>
            {subtitle}
          </div>
        </div>
      </div>
    ),
    socialImageSize,
  );
}
