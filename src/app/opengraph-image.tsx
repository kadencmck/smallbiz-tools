import { ImageResponse } from "next/og";

export const alt = "SmallBiz Tools - Free Online Tools for Small Business Owners";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            color: "#171717",
            marginBottom: 16,
          }}
        >
          SmallBiz Tools
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#6b7280" }}>
          Free Online Tools for Small Business Owners
        </div>
      </div>
    ),
    { ...size }
  );
}
