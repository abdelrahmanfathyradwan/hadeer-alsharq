import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import { CtaBand, LinkPills } from "@/components/ContentBlocks";
import { createPageMetadata, jsonLdGraph, breadcrumbLd } from "@/lib/seo";
import { servicesData } from "@/lib/services";
import { citiesData } from "@/lib/locations";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "خدمات سفلتة الطرق والبنية التحتية في جدة | هدير الشرق",
  description:
    "خدمات هدير الشرق للمقاولات العامة: سفلتة الطرق، سفلتة مواقف السيارات، صيانة وإصلاح الطرق، وأعمال البنية التحتية في جدة ومكة المكرمة والطائف بمواصفات معتمدة.",
  path: "/services",
  ogEyebrow: "خدمات هدير الشرق",
  ogTitle: "سفلتة الطرق والبنية التحتية في جدة",
});

const jsonLd = jsonLdGraph([
  {
    "@type": "ItemList",
    "@id": `${absoluteUrl("/services")}#services`,
    name: "خدمات هدير الشرق للمقاولات العامة",
    itemListElement: servicesData.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: absoluteUrl(service.path),
    })),
  },
  breadcrumbLd([
    { name: "الرئيسية", path: "/" },
    { name: "خدماتنا", path: "/services" },
  ]),
]);

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main" className="pt-20">
        <Services as="h1" />

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="glass-card rounded-2xl border border-road-500/20 bg-road-500/[0.05] p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 text-balance">
              لا تعرف أي خدمة تحتاج؟ ابدأ بتحديد المشكلة
            </h2>
            <p className="text-sm md:text-base text-asphalt-300 leading-relaxed mb-5">
              إذا كانت الأرض ترابية أو تحتاج تأسيساً فابدأ بخدمة{" "}
              <Link href="/services/infrastructure-works" className="text-road-400 underline underline-offset-4">
                أعمال البنية التحتية
              </Link>
              ، وإن كان الطريق قائماً لكنه تعرّض لتشققات وحفر فابدأ بـ{" "}
              <Link href="/services/road-maintenance" className="text-road-400 underline underline-offset-4">
                صيانة وإصلاح الطرق
              </Link>
              ، أما الطرق الجديدة والمواقف فراجع{" "}
              <Link href="/services/asphalt-paving" className="text-road-400 underline underline-offset-4">
                سفلتة الطرق
              </Link>{" "}
              و{" "}
              <Link href="/services/parking-paving" className="text-road-400 underline underline-offset-4">
                سفلتة مواقف السيارات
              </Link>
              . ويمكنك دائماً الاطلاع على{" "}
              <Link href="/services/asphalt-paving/pricing" className="text-road-400 underline underline-offset-4">
                جدول الأسعار الاسترشادي 2026
              </Link>
              .
            </p>
          </div>

          <LinkPills
            title="مواقع الخدمة"
            items={citiesData.map((city) => ({
              label: `سفلتة الطرق في ${city.name}`,
              href: city.path,
              description: city.answerFirst.split(". ").slice(0, 1).join(". "),
            }))}
          />

          <CtaBand
            title="احصل على عرض سعر مكتوب لمشروعك"
            text="معاينة مجانية داخل جدة ورفع مساحي وعرض مفصل ببنود واضحة. نتشرف بخدمتكم على مدار الساعة."
            whatsappMessage="مرحباً، أرغب في استشارة لاختيار الخدمة المناسبة لمشروعي."
          />
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
