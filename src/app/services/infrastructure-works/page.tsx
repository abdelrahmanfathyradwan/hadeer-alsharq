import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { getService } from "@/lib/services";
import { createServiceMetadata } from "@/lib/seo";

const service = getService("infrastructure-works");

export const metadata: Metadata = createServiceMetadata({
  title: service.title,
  description: service.metaDescription,
  path: service.path,
  ogTitle: service.headline,
  keywords: service.keywords,
});

export default function InfrastructureWorksPage() {
  return <ServicePage service={service} />;
}
