import type { Metadata } from "next";

const BASE_URL = "https://www.hadeer-alsharq.com";
const DEFAULT_IMAGE = `${BASE_URL}/5.jpeg`;

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = path ? `${BASE_URL}${path}` : BASE_URL;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "ar_SA",
      siteName: "هدير الشرق للمقاولات العامة",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function createServiceMetadata({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${BASE_URL}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "ar_SA",
      siteName: "هدير الشرق للمقاولات العامة",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function createServiceJsonLd({
  serviceName,
  description,
  path,
  breadcrumbName,
  faqList,
}: {
  serviceName: string;
  description: string;
  path: string;
  breadcrumbName: string;
  faqList: { q: string; a: string }[];
}) {
  const url = `${BASE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: serviceName,
        description,
        url,
        serviceType: serviceName,
        provider: {
          "@id": BASE_URL,
          "@type": "ConstructionBusiness",
          name: "هدير الشرق للمقاولات العامة",
          url: BASE_URL,
        },
        areaServed: [
          { "@type": "City", name: "Jeddah" },
          { "@type": "City", name: "Makkah" },
          { "@type": "City", name: "Taif" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "خدماتنا",
            item: `${BASE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: breadcrumbName,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqList.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };
}
