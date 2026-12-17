import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { HiOutlineBookOpen, HiOutlineCalendarDays, HiArrowLeft } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "المدونة الهندسية | مقالات المقاولات والبنية التحتية - هدير الشرق",
  description:
    "مقالات هندسية متخصصة من شركة هدير الشرق للمقاولات العامة حول تنفيذ الطرق، البنية التحتية، الاستشارات الهندسية، وضبط جودة المشاريع الإنشائية.",
  alternates: {
    canonical: "https://www.hadeer-alsharq.com/blog",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const articles = [
  {
    slug: "/blog/engineering-consultancy-and-supervision-in-construction",
    title: "أهمية الاستشارات الهندسية والإشراف الفني في نجاح مشاريع المقاولات والبنية التحتية",
    excerpt:
      "تعرف على أهمية الاستشارات الهندسية والإشراف الفني في نجاح مشاريع المقاولات والبنية التحتية، ودور التخطيط ومراقبة الجودة في تحسين نتائج التنفيذ.",
    date: "17 ديسمبر 2026",
    image: "/7.jpeg",
    category: "الهندسة والبنية التحتية",
  },
];

export default function BlogIndexPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <Navbar locale="ar" />

      <main className="pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-road-500/10 border border-road-500/20 text-road-400 text-xs font-semibold mb-4">
            <HiOutlineBookOpen className="w-4 h-4" />
            <span>المعرفة الهندسية</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            المدونة الهندسية
          </h1>
          <p className="text-asphalt-300 text-base sm:text-lg max-w-2xl">
            محتوى تثقيفي متخصص في أعمال الطرق، البنية التحتية، التخطيط الهندسي، وإدارة جودة مشاريع المقاولات.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-road-500/30 transition-all flex flex-col"
            >
              <Link href={article.slug} className="relative aspect-[16/10] block overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-asphalt-400 mb-3">
                  <span className="text-road-400 font-semibold">{article.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <HiOutlineCalendarDays className="w-3.5 h-3.5" />
                    <span>{article.date}</span>
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white mb-3 leading-snug">
                  <Link href={article.slug} className="hover:text-road-400 transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm text-asphalt-300 leading-relaxed mb-5 flex-1">
                  {article.excerpt}
                </p>
                <Link
                  href={article.slug}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-road-400 hover:text-road-300 transition-colors"
                >
                  <span>اقرأ المقال كاملاً</span>
                  <HiArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer locale="ar" />
      <FloatingButtons locale="ar" />
    </div>
  );
}
