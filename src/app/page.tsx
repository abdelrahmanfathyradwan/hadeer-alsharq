import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import type { Locale } from "@/lib/translations";

export const metadata: Metadata = {
  title: "شركة أسفلت في جدة | مقاول سفلتة طرق معتمد - هدير الشرق",
  description:
    "أفضل مقاول أسفلت في جدة. متخصصون في سفلتة الطرق، البنية التحتية، وتخطيط المواقف بأحدث المعدات. خبرة 15 عاماً في مشاريع الطرق بجدة. اطلب عرض سعر الآن!",
  alternates: {
    canonical: "https://www.hadeer-alsharq.com",
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  const locale: Locale = lang === "en" ? "en" : "ar";

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كم سعر متر الأسفلت في جدة؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "يختلف السعر بناءً على مساحة المشروع ونوع الطبقة المطلوبة (5سم أو 7سم). نحن نقدم أفضل الأسعار التنافسية في جدة مع ضمان الجودة. تواصل معنا لمعاينة الموقع وتحديد السعر النهائي.",
        },
      },
      {
        "@type": "Question",
        name: "هل تقومون بسفلتة مواقف السيارات الصغيرة؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، نحن متخصصون في سفلتة كافة المساحات بدءاً من مواقف القصور والمنازل والمصانع إلى المخططات السكنية الكبرى والطرق الرئيسية.",
        },
      },
      {
        "@type": "Question",
        name: "ما هي مدة تنفيذ مشاريع السفلتة؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "تعتمد المدة على حجم المشروع، ولكننا نتميز بسرعة التنفيذ مع الالتزام التام بالمواصفات الفنية. المشاريع الصغيرة قد تستغرق يوماً واحداً فقط.",
        },
      },
      {
        "@type": "Question",
        name: "هل أعمالكم معتمدة من أمانة جدة؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، كافة أعمالنا تنفذ وفق اشتراطات وكود أمانة جدة ووزارة النقل، ونستخدم مواد ومختبرات معتمدة لضمان الجودة.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <Services locale={locale} />
        <Projects locale={locale} />
        <Gallery locale={locale} />
        <About locale={locale} />
        <FAQ locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
      <FloatingButtons locale={locale} />
    </div>
  );
}

