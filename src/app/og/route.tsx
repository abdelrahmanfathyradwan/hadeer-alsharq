import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import widths from "./widths.json";

export const runtime = "nodejs";

type Fonts = { bold: ArrayBuffer; black: ArrayBuffer; logo: string };

let fontsCache: Fonts | null = null;

function loadFonts(): Fonts {
  if (!fontsCache) {
    const toArrayBuffer = (file: Buffer): ArrayBuffer =>
      file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
    fontsCache = {
      bold: toArrayBuffer(readFileSync(join(process.cwd(), "src/app/og/fonts/Cairo-Bold.ttf"))),
      logo: `data:image/png;base64,${readFileSync(join(process.cwd(), "public/images/emblem-light.png")).toString("base64")}`,
      black: toArrayBuffer(readFileSync(join(process.cwd(), "src/app/og/fonts/Cairo-Black.ttf"))),
    };
  }
  return fontsCache;
}

const NON_JOINING = new Set("اأإآدذرزوؤةىء");
const isArabic = (char?: string) => Boolean(char && char >= "\u0621" && char <= "\u064A");

/** Width in em of a word once its Arabic letters are joined (the renderer measures them unjoined). */
function wordWidth(word: string, weight: 700 | 900): number {
  const table = widths[String(weight) as "700" | "900"] as Record<string, number[]>;
  let total = 0;
  for (let i = 0; i < word.length; i++) {
    const joinsPrevious = isArabic(word[i]) && isArabic(word[i - 1]) && !NON_JOINING.has(word[i - 1]);
    const ligature = table[word.slice(i, i + 2)];
    if (ligature) {
      total += ligature[joinsPrevious ? 3 : 0];
      i++;
      continue;
    }
    const joinsNext = isArabic(word[i]) && !NON_JOINING.has(word[i]) && isArabic(word[i + 1]) && word[i + 1] !== "ء";
    const form = joinsPrevious ? (joinsNext ? 2 : 3) : joinsNext ? 1 : 0;
    total += (table[word[i]] ?? [0.6, 0.6, 0.6, 0.6])[form];
  }
  return total;
}

/** The renderer lays words out left to right, so Arabic word order and widths are set explicitly. */
function Rtl({ text, size, weight = 700, wrap = false }: { text: string; size: number; weight?: 700 | 900; wrap?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "row-reverse", flexWrap: wrap ? "wrap" : "nowrap" }}>
      {text.split(/\s+/).map((raw, index) => {
        const word = raw.replace(/^(\d[\d.,%]*)([:،])$/, "$2$1");
        return (
          <span
            key={index}
            style={{ width: wordWidth(word, weight) * size, marginLeft: size * 0.26, whiteSpace: "nowrap", flexShrink: 0 }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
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
  const { bold, black, logo } = loadFonts();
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={190} height={90} alt="" style={{ marginRight: 20 }} />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div style={{ display: "flex", fontSize: 32, fontWeight: 900, color: "#ffffff", lineHeight: 1.25 }}>
                <Rtl text="هدير الشرق" size={32} weight={900} />
              </div>
              <div style={{ display: "flex", fontSize: 19, fontWeight: 700, color: "#a3a3a3", lineHeight: 1.4 }}>
                <Rtl text="للمقاولات العامة" size={19} />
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
            <Rtl text={eyebrow} size={22} />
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
              display: "flex",
              width: "100%",
              justifyContent: "flex-end",
              fontSize: titleSize,
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.45,
            }}
          >
            <Rtl text={title} size={titleSize} weight={900} wrap />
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
            <div style={{ display: "flex", fontSize: 19, fontWeight: 700, color: "#a3a3a3", marginTop: 4 }}>
              <Rtl text="جدة • مكة المكرمة • الطائف • حائل" size={19} />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#e5e5e5", direction: "ltr" }}>
              +966 56 563 3240
            </div>
            <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "#a3a3a3", marginTop: 4 }}>
              <Rtl text="سفلتة طرق • بنية تحتية • صيانة" size={18} />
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
