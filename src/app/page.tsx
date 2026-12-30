import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import KnowledgeHub from "@/components/KnowledgeHub";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import JsonLd from "@/components/JsonLd";
import { translations } from "@/lib/translations";
import { faqLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "شركة أسفلت في جدة | مقاول سفلتة طرق معتمد — هدير الشرق",
  description:
    "شركة أسفلت في جدة: سفلتة الطرق، مواقف السيارات، صيانة الطرق، وأعمال البنية التحتية بمواصفات أمانة جدة ووزارة النقل. خبرة تتجاوز 15 عاماً ومشاريع في جدة ومكة المكرمة والطائف.",
  alternates: {
    canonical: "https://www.hadeer-alsharq.com",
  },
};

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    ...faqLd(
      translations.ar.faq.items.map((item) => ({ q: item.question, a: item.answer })),
      "/"
    ),
  };

  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative">
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <Gallery />
        <About />
        <KnowledgeHub />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
