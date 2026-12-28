import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 84,
          letterSpacing: -3,
          color: "#8fd0c4",
          background: "#11151a",
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
