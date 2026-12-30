import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const runtime = "nodejs";

type Fonts = { bold: ArrayBuffer; black: ArrayBuffer };

let fontsCache: Fonts | null = null;

function loadFonts(): Fonts {
  if (!fontsCache) {
    const toArrayBuffer = (file: Buffer): ArrayBuffer =>
      file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
    fontsCache = {
      bold: toArrayBuffer(readFileSync(join(process.cwd(), "src/app/og/fonts/Cairo-Bold.ttf"))),
      black: toArrayBuffer(readFileSync(join(process.cwd(), "src/app/og/fonts/Cairo-Black.ttf"))),
    };
  }
  return fontsCache;
}

function truncate(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = truncate(searchParams.get("title")?.trim() || "شركة أسفلت في جدة — هدير الشرق", 105);
  const eyebrow = truncate(
    searchParams.get("eyebrow")?.trim() || "هدير الشرق للمقاولات العامة",
    55
  );
  const { bold, black } = loadFonts();
  const titleSize = title.length > 85 ? 44 : title.length > 60 ? 50 : title.length > 38 ? 56 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "linear-gradient(135deg, #0a0a0a 0%, #141414 55%, #1f1a0d 100%)",
          padding: "58px 68px",
          fontFamily: "Cairo",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "100%",
            height: 10,
            backgroundImage: "linear-gradient(90deg, #d97706, #fbbf24, #d97706)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              direction: "ltr",
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 14,
                backgroundColor: "#f59e0b",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 16,
                flexShrink: 0,
              }}
            >
              <div style={{ width: 22, height: 6, borderRadius: 3, backgroundColor: "#0a0a0a", marginBottom: 6 }} />
              <div style={{ width: 34, height: 6, borderRadius: 3, backgroundColor: "#0a0a0a", marginBottom: 6 }} />
              <div style={{ width: 46, height: 6, borderRadius: 3, backgroundColor: "#0a0a0a" }} />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                direction: "rtl",
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: "#ffffff", lineHeight: 1.25 }}>
                هدير الشرق
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#a3a3a3", lineHeight: 1.4 }}>
                للمقاولات العامة
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 999,
              border: "2px solid rgba(245,158,11,0.4)",
              backgroundColor: "rgba(245,158,11,0.12)",
              color: "#fbbf24",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            marginTop: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              fontSize: titleSize,
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.45,
              textAlign: "right",
              direction: "rtl",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 23, fontWeight: 700, color: "#fbbf24", direction: "ltr" }}>
              www.hadeer-alsharq.com
            </div>
            <div style={{ fontSize: 19, fontWeight: 700, color: "#a3a3a3", marginTop: 4 }}>
              جدة • مكة المكرمة • الطائف
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#e5e5e5", direction: "ltr" }}>
              +966 56 563 3240
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#a3a3a3", marginTop: 4 }}>
              سفلتة طرق • بنية تحتية • صيانة
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Cairo", data: black, weight: 900, style: "normal" },
        { name: "Cairo", data: bold, weight: 700, style: "normal" },
      ],
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800",
      },
    }
  );
}
