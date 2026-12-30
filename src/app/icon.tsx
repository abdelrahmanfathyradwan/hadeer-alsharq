import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          <div style={{ width: 16, height: 5, borderRadius: 3, backgroundColor: "#fbbf24", marginBottom: 6 }} />
          <div style={{ width: 30, height: 5, borderRadius: 3, backgroundColor: "#f59e0b", marginBottom: 6 }} />
          <div style={{ width: 44, height: 5, borderRadius: 3, backgroundColor: "#d97706" }} />
        </div>
      </div>
    ),
    size
  );
}
