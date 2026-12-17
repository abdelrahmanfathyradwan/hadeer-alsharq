import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hadeer-alsharq.com"),
  title: "شركة أسفلت في جدة | مقاول سفلتة طرق معتمد - هدير الشرق",
  description:
    "أفضل مقاول أسفلت في جدة. متخصصون في سفلتة الطرق، البنية التحتية، وتخطيط المواقف بأحدث المعدات. خبرة 15 عاماً في مشاريع الطرق بجدة. اطلب عرض سعر الآن!",
  keywords:
    "شركة أسفلت في جدة, مقاول أسفلت جدة, سفلتة طرق جدة, road construction Jeddah, asphalt contractor Jeddah, infrastructure company Saudi Arabia, تخطيط طرق, علامات طرق, شركة سفلتة بجدة",
  authors: [{ name: "هدير الشرق للمقاولات العامة" }],
  creator: "هدير الشرق",
  openGraph: {
    title: "شركة أسفلت في جدة | مقاول سفلتة طرق معتمد - هدير الشرق",
    description:
      "شركة رائدة في سفلتة الطرق والبنية التحتية في جدة والمملكة العربية السعودية. Leading asphalt contractor & road construction in Jeddah.",
    locale: "ar_SA",
    alternateLocale: "en_US",
    type: "website",
    siteName: "هدير الشرق للمقاولات العامة",
    url: "https://www.hadeer-alsharq.com",
    images: [
      {
        url: "https://www.hadeer-alsharq.com/5.jpeg",
        width: 1200,
        height: 630,
        alt: "شركة هدير الشرق للمقاولات العامة وسفلتة الطرق بجدة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة أسفلت في جدة - هدير الشرق",
    description:
      "مقاول أسفلت معتمد في جدة. Road construction & asphalt paving in Jeddah.",
    images: ["https://www.hadeer-alsharq.com/5.jpeg"],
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
  alternates: {
    canonical: "https://www.hadeer-alsharq.com",
    languages: {
      "ar-SA": "https://www.hadeer-alsharq.com",
      "en-US": "https://www.hadeer-alsharq.com/?lang=en",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ConstructionBusiness",
        "name": "Hadeer Al Sharq General Contracting | هدير الشرق للمقاولات العامة",
        "image": "https://www.hadeer-alsharq.com/5.jpeg",
        "@id": "https://www.hadeer-alsharq.com",
        "url": "https://www.hadeer-alsharq.com",
        "telephone": "+966565633240",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "حي المروة",
          "addressLocality": "جدة",
          "addressRegion": "منطقة مكة المكرمة",
          "postalCode": "23541",
          "addressCountry": "SA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 21.6167,
          "longitude": 39.1667
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        },
        "areaServed": [
          {
            "@type": "City",
            "name": "Jeddah"
          },
          {
            "@type": "City",
            "name": "Makkah"
          },
          {
            "@type": "City",
            "name": "Taif"
          }
        ],
        "description": "أفضل مقاول أسفلت في جدة. متخصصون في سفلتة الطرق، البنية التحتية، وتخطيط المواقف بأحدث المعدات وخبرة تتجاوز 15 عاماً.",
        "priceRange": "$$",
        "knowsAbout": [
          "سفلتة الطرق",
          "أعمال البنية التحتية",
          "تخطيط المواقف والدهانات المرورية",
          "صيانة وإصلاح الطرق",
          "Asphalt Paving",
          "Road Construction",
          "Infrastructure Works"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+966565633240",
          "contactType": "customer service",
          "areaServed": "SA",
          "availableLanguage": ["Arabic", "English"]
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "خدمات هدير الشرق للمقاولات العامة",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "سفلتة الطرق بجدة",
                "url": "https://www.hadeer-alsharq.com/services/asphalt-paving"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "أعمال البنية التحتية",
                "url": "https://www.hadeer-alsharq.com/services/infrastructure-works"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "سفلتة مواقف السيارات",
                "url": "https://www.hadeer-alsharq.com/services/parking-paving"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "صيانة وإصلاح الطرق",
                "url": "https://www.hadeer-alsharq.com/services/road-maintenance"
              }
            }
          ]
        },
        "sameAs": [
          "https://wa.me/966565633240"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.hadeer-alsharq.com/#website",
        "url": "https://www.hadeer-alsharq.com",
        "name": "هدير الشرق للمقاولات العامة",
        "publisher": {
          "@id": "https://www.hadeer-alsharq.com"
        },
        "inLanguage": ["ar-SA", "en-US"]
      }
    ]
  };

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
