import type { Metadata, Viewport } from "next";
import { Cairo, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { SITE, ogImageUrl } from "@/lib/site";
import { jsonLdGraph, organizationLd, websiteLd } from "@/lib/seo";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

const HOME_TITLE = "شركة أسفلت في جدة | مقاول سفلتة طرق معتمد — هدير الشرق";
const HOME_DESCRIPTION =
  "شركة أسفلت في جدة: سفلتة الطرق، سفلتة مواقف السيارات، صيانة الطرق، وأعمال البنية التحتية بمواصفات أمانة جدة ووزارة النقل. خبرة تتجاوز 15 عاماً ومشاريع منفذة في جدة ومكة المكرمة والطائف.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOME_TITLE,
    template: "%s",
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "شركة أسفلت في جدة",
    "مقاول أسفلت جدة",
    "سفلتة طرق جدة",
    "سفلتة مواقف سيارات جدة",
    "صيانة طرق جدة",
    "أعمال البنية التحتية جدة",
    "مقاولات عامة جدة",
    "أسعار سفلتة الطرق في جدة",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE.url,
    siteName: SITE.name,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: ogImageUrl("مقاول أسفلت معتمد — جدة ومكة والطائف", "شركة أسفلت في جدة"),
        width: 1200,
        height: 630,
        alt: "شركة هدير الشرق للمقاولات العامة — سفلتة الطرق في جدة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [ogImageUrl("مقاول أسفلت معتمد — جدة ومكة والطائف", "شركة أسفلت في جدة")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = jsonLdGraph([organizationLd(), websiteLd()]);

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${notoArabic.variable} ${cairo.variable} bg-asphalt-950`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <JsonLd data={jsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-lg focus:bg-road-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-asphalt-950"
        >
          تجاوز إلى المحتوى الرئيسي
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
