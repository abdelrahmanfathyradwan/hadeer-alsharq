export const SITE = {
  url: "https://www.hadeer-alsharq.com",
  name: "شركة هدير الشرق للمقاولات العامة",
  shortName: "هدير الشرق",
  nameEn: "Hadeer Al Sharq General Contracting",
  description:
    "شركة هدير الشرق للمقاولات العامة — مقاول أسفلت وسفلتة طرق في جدة ومكة المكرمة والطائف، متخصصة في أعمال البنية التحتية وصيانة الطرق وسفلتة مواقف السيارات بخبرة تتجاوز 15 عاماً.",
  phones: [
    { display: "0565633240", intl: "+966565633240", label: "رقم التواصل الرئيسي" },
    { display: "0568515785", intl: "+966568515785", label: "رقم الطوارئ والمشاريع" },
  ],
  whatsapp: "966565633240",
  address: {
    street: "حي المروة",
    city: "جدة",
    region: "منطقة مكة المكرمة",
    postalCode: "23541",
    country: "SA",
    countryName: "المملكة العربية السعودية",
    full: "حي المروة، جدة 23541، منطقة مكة المكرمة، المملكة العربية السعودية",
  },
  geo: { lat: 21.6167, lng: 39.1667 },
  hours: "على مدار الساعة — 7 أيام في الأسبوع",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=%D8%B4%D8%B1%D9%83%D8%A9+%D9%87%D8%AF%D9%8A%D8%B1+%D8%A7%D9%84%D8%B4%D8%B1%D9%82+%D9%84%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D8%A7%D8%AA+%D8%A7%D9%84%D8%B9%D8%A7%D9%85%D8%A9+%D8%AC%D8%AF%D8%A9",
  mapEmbedUrl:
    "https://www.google.com/maps?q=%D8%AD%D9%8A%20%D8%A7%D9%84%D9%85%D8%B1%D9%88%D8%A9%20%D8%AC%D8%AF%D8%A9&output=embed",
  logoUrl: "/images/logo.png",
  defaultOgImage: "/5.jpeg",
  contentUpdated: "2027-01-01",
  author: {
    name: "م. عبدالرحمن فتحي",
    title: "مهندس ومستشار محتوى تقني — FathyTech",
    jobTitle: "مهندس ومستشار محتوى تقني",
  },
  serviceAreas: ["جدة", "مكة المكرمة", "الطائف", "حائل"],
  knowsAbout: [
    "سفلتة الطرق",
    "رصف الأسفلت",
    "الخلطة الأسفلتية الساخنة",
    "الأسفلت البارد",
    "أعمال البنية التحتية",
    "شبكات الصرف الصحي ومياه الأمطار",
    "صيانة وإصلاح الطرق",
    "سفلتة مواقف السيارات",
    "الدهانات المرورية والعلامات الأرضية",
    "ضبط جودة الدمك والاختبارات المعملية",
    "Asphalt Paving",
    "Road Construction",
    "Infrastructure Works",
    "Road Maintenance",
  ],
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "مرحباً، أرغب في الاستفسار عن خدمات هدير الشرق وطلب عرض سعر.";

export const WHATSAPP_BASE = `https://wa.me/${SITE.whatsapp}`;

export function absoluteUrl(path = "/"): string {
  if (!path) return SITE.url;
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappHref(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function telHref(intlPhone: string): string {
  return `tel:${intlPhone}`;
}

export function ogImageUrl(eyebrow: string, title: string): string {
  const params = new URLSearchParams({ eyebrow, title });
  return `${SITE.url}/og?${params.toString()}`;
}

export function formatArabicDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("ar-SA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    calendar: "gregory",
    numberingSystem: "latn",
  }).format(date);
}
