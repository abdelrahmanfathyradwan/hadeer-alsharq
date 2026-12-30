import { ImageResponse } from "next/og";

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
          backgroundColor: "#0a0a0a",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 48, height: 14, borderRadius: 7, backgroundColor: "#fbbf24", marginBottom: 18 }} />
          <div style={{ width: 88, height: 14, borderRadius: 7, backgroundColor: "#f59e0b", marginBottom: 18 }} />
          <div style={{ width: 128, height: 14, borderRadius: 7, backgroundColor: "#d97706" }} />
        </div>
      </div>
    ),
    size
  );
}
