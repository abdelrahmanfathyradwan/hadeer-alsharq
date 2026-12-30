import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CtaBand, LinkPills } from "@/components/ContentBlocks";
import { createPageMetadata, jsonLdGraph, breadcrumbLd } from "@/lib/seo";
import { projectsData } from "@/lib/projects";
import { servicesData } from "@/lib/services";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "مشاريعنا في سفلتة الطرق والبنية التحتية بجدة | هدير الشرق",
  description:
    "دراسات حالة لمشاريع سفلتة الطرق والبنية التحتية والمواقف التي نفذتها شركة هدير الشرق في جدة ومكة المكرمة والطائف وحائل: النطاق والمواد والمدة والنتائج.",
  path: "/projects",
  ogEyebrow: "مشاريع هدير الشرق",
  ogTitle: "مشاريع سفلتة وبنية تحتية منفذة",
});

const jsonLd = jsonLdGraph([
  {
    "@type": "ItemList",
    "@id": `${absoluteUrl("/projects")}#projects`,
    name: "مشاريع شركة هدير الشرق للمقاولات العامة",
    itemListElement: projectsData.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(project.path),
    })),
  },
  breadcrumbLd([
    { name: "الرئيسية", path: "/" },
    { name: "مشاريعنا", path: "/projects" },
  ]),
]);

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative">
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main" className="pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-8">
          <Breadcrumbs items={[{ name: "الرئيسية", href: "/" }, { name: "مشاريعنا" }]} />
          <p className="max-w-3xl text-sm md:text-base text-asphalt-300 leading-relaxed mb-6 text-pretty">
            كل مشروع في هذه الصفحة موثق بدراسة حالة توضح الموقع والنطاق والمواد والمدة والنتائج المحققة، لتتعرف
            على طريقة عملنا قبل أن تطلب معاينة لمشروعك. تصفح{" "}
            <Link href="/services" className="text-road-400 underline underline-offset-4">
              خدماتنا
            </Link>{" "}
            أو اطلع على{" "}
            <Link href="/services/asphalt-paving/pricing" className="text-road-400 underline underline-offset-4">
              الأسعار الاسترشادية 2026
            </Link>
            .
          </p>
        </div>

        <Projects as="h1" />
        <Gallery />

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <LinkPills
            title="الخدمات المرتبطة بمشاريعنا"
            items={servicesData.map((service) => ({
              label: service.name,
              href: service.path,
              description: service.answerFirst.split(". ").slice(0, 1).join(". "),
            }))}
          />
          <CtaBand
            title="مشروعك القادم يمكن أن يكون التالي في قائمتنا"
            text="أرسل تفاصيل الموقع والمساحة وسنرتب معاينة مجانية داخل جدة مع عرض سعر مكتوب."
            whatsappMessage="مرحباً، تصفحت صفحة المشاريع وأرغب في تنفيذ مشروع مشابه."
          />
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
