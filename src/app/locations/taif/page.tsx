import type { Metadata } from "next";
import CityPage from "@/components/CityPage";
import { citiesBySlug } from "@/lib/locations";
import { createPageMetadata } from "@/lib/seo";

const city = citiesBySlug.taif;

export const metadata: Metadata = createPageMetadata({
  title: city.title,
  description: city.metaDescription,
  path: city.path,
  ogEyebrow: "مواقع الخدمة — هدير الشرق",
  ogTitle: city.headline,
  keywords: city.keywords,
});

export default function TaifLocationPage() {
  return <CityPage city={city} />;
}
