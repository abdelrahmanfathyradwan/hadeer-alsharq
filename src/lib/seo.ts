import type { Metadata } from "next";
import { COMPANY } from "./company";
import { SITE, WHATSAPP_BASE, absoluteUrl, ogImageUrl } from "./site";

export type FaqItem = { q: string; a: string };
export type Crumb = { name: string; path: string };

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function breadcrumbLd(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: FaqItem[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function organizationLd() {
  return {
    "@type": "ConstructionBusiness",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: SITE.nameEn,
    url: SITE.url,
    slogan: "مقاول أسفلت وسفلتة طرق في جدة ومكة المكرمة والطائف",
    description: SITE.description,
    ...(COMPANY.foundedYear ? { foundingDate: COMPANY.foundedYear } : {}),
    ...(COMPANY.vatNumber ? { vatID: COMPANY.vatNumber } : {}),
    ...(COMPANY.crNumber
      ? { identifier: { "@type": "PropertyValue", name: "السجل التجاري", value: COMPANY.crNumber } }
      : {}),
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE.url}/#logo`,
      url: absoluteUrl(SITE.logoUrl),
      caption: SITE.name,
    },
    image: [absoluteUrl("/5.jpeg"), absoluteUrl("/4.jpeg"), absoluteUrl("/18.jpeg")],
    telephone: SITE.phones[0].intl,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "City", name: "جدة", alternateName: "Jeddah" },
      { "@type": "City", name: "مكة المكرمة", alternateName: "Makkah" },
      { "@type": "City", name: "الطائف", alternateName: "Taif" },
      { "@type": "City", name: "حائل", alternateName: "Hail" },
    ],
    knowsAbout: [...SITE.knowsAbout],
    priceRange: "$$",
    currenciesAccepted: "SAR",
    paymentAccepted: "نقداً، تحويل بنكي، شيكات",
    sameAs: [WHATSAPP_BASE, ...COMPANY.officialProfiles],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phones[0].intl,
        contactType: "المبيعات وعروض الأسعار",
        areaServed: "SA",
        availableLanguage: ["Arabic"],
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.phones[1].intl,
        contactType: "الطوارئ والمشاريع",
        areaServed: "SA",
        availableLanguage: ["Arabic"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات هدير الشرق للمقاولات العامة",
      itemListElement: [
        { name: "سفلتة الطرق بجدة", path: "/services/asphalt-paving" },
        { name: "أعمال البنية التحتية", path: "/services/infrastructure-works" },
        { name: "سفلتة مواقف السيارات", path: "/services/parking-paving" },
        { name: "صيانة وإصلاح الطرق", path: "/services/road-maintenance" },
        { name: "عوامل تسعير السفلتة", path: "/services/asphalt-paving/pricing" },
      ].map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          url: absoluteUrl(item.path),
          provider: { "@id": ORG_ID },
        },
      })),
    },
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.nameEn,
    inLanguage: "ar-SA",
    publisher: { "@id": ORG_ID },
  };
}

export function providerRef() {
  return { "@type": "ConstructionBusiness", "@id": ORG_ID, name: SITE.name, url: SITE.url };
}

export function howToLd({
  name,
  description,
  steps,
  path,
}: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  path: string;
}) {
  return {
    "@type": "HowTo",
    "@id": `${absoluteUrl(path)}#howto`,
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${absoluteUrl(path)}#steps`,
    })),
  };
}

export function serviceLd({
  serviceName,
  description,
  path,
  crumbs,
  faqs,
  steps,
  images,
  areaServed = ["جدة", "مكة المكرمة", "الطائف"],
}: {
  serviceName: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  faqs: FaqItem[];
  steps?: { name: string; text: string }[];
  images?: string[];
  areaServed?: string[];
}) {
  const url = absoluteUrl(path);
  const nodes: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: serviceName,
      serviceType: serviceName,
      description,
      url,
      image: (images ?? [SITE.defaultOgImage]).map((image) => absoluteUrl(image)),
      provider: providerRef(),
      areaServed: areaServed.map((name) => ({ "@type": "City", name })),
      availableChannel: {
        "@type": "ServiceChannel",
        servicePhone: SITE.phones[0].intl,
        serviceUrl: url,
      },
    },
    breadcrumbLd(crumbs),
  ];
  if (steps?.length) {
    nodes.push(howToLd({ name: serviceName, description, steps, path }));
  }
  if (faqs.length) {
    nodes.push(faqLd(faqs, path));
  }
  return jsonLdGraph(nodes);
}

export function projectLd({
  name,
  description,
  path,
  images,
  locationName,
  serviceName,
  servicePath,
  properties,
  projectType = "مشروع مقاولات وطرق",
}: {
  name: string;
  description: string;
  path: string;
  images: string[];
  locationName: string;
  serviceName: string;
  servicePath?: string;
  properties: { name: string; value: string }[];
  projectType?: string;
}) {
  const url = absoluteUrl(path);
  return jsonLdGraph([
    {
      "@type": "Project",
      "@id": `${url}#project`,
      name,
      description,
      url,
      ...(images.length > 0 ? { image: images.map((image) => absoluteUrl(image)) } : {}),
      genre: projectType,
      locationCreated: {
        "@type": "Place",
        name: locationName,
        address: {
          "@type": "PostalAddress",
          addressLocality: locationName,
          addressCountry: "SA",
        },
      },
      provider: providerRef(),
      about: {
        "@type": "Service",
        name: serviceName,
        ...(servicePath ? { url: absoluteUrl(servicePath) } : {}),
      },
      additionalType: "https://en.wikipedia.org/wiki/Construction",
      additionalProperty: properties.map((property) => ({
        "@type": "PropertyValue",
        name: property.name,
        value: property.value,
      })),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    ...(images.length > 0
      ? [
          {
            "@type": "ImageGallery",
            "@id": `${url}#gallery`,
            name: `معرض صور ${name}`,
            image: images.map((image) => absoluteUrl(image)),
            about: { "@id": `${url}#project` },
          },
        ]
      : []),
    breadcrumbLd([
      { name: "الرئيسية", path: "/" },
      { name: "مشاريعنا", path: "/projects" },
      { name, path },
    ]),
  ]);
}

export function articleLd({
  headline,
  description,
  path,
  image,
  publishedAt,
  updatedAt,
  section,
  keywords,
  wordCount,
}: {
  headline: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
  section: string;
  keywords?: string[];
  wordCount?: number;
}) {
  const url = absoluteUrl(path);
  return jsonLdGraph([
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      image: [absoluteUrl(image)],
      datePublished: publishedAt,
      dateModified: updatedAt,
      inLanguage: "ar-SA",
      articleSection: section,
      ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
      ...(wordCount ? { wordCount } : {}),
      author: {
        "@type": "Person",
        name: SITE.author.name,
        jobTitle: SITE.author.jobTitle,
        url: absoluteUrl("/about#team"),
        worksFor: { "@id": ORG_ID },
      },
      publisher: {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logoUrl) },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      isPartOf: { "@id": WEBSITE_ID },
    },
    breadcrumbLd([
      { name: "الرئيسية", path: "/" },
      { name: "المدونة الهندسية", path: "/blog" },
      { name: headline, path },
    ]),
  ]);
}

export function createPageMetadata({
  title,
  description,
  path,
  image,
  ogEyebrow,
  ogTitle,
  keywords,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  articleSection,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogEyebrow?: string;
  ogTitle?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
}): Metadata {
  const url = absoluteUrl(path || "/");
  const resolvedImage = image
    ? image.startsWith("http")
      ? image
      : absoluteUrl(image)
    : ogImageUrl(ogEyebrow ?? SITE.name, ogTitle ?? title);
  const images = [
    {
      url: resolvedImage,
      width: 1200,
      height: 630,
      alt: ogTitle ?? title,
    },
  ];

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "ar_SA",
      type,
      images,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            section: articleSection,
            authors: [SITE.author.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
  };
}

export function createServiceMetadata(args: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  keywords?: string[];
  image?: string;
}): Metadata {
  return createPageMetadata({
    ...args,
    ogEyebrow: "خدمات هدير الشرق للمقاولات",
  });
}
