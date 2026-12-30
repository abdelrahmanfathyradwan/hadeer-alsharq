import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import ThankYouActions from "@/components/ThankYouActions";
import { createPageMetadata } from "@/lib/seo";
import { HiOutlineCheckCircle } from "react-icons/hi2";

export const metadata: Metadata = createPageMetadata({
  title: "شكراً لتواصلك | هدير الشرق للمقاولات العامة",
  description: "تم استلام طلبك، وفريق هدير الشرق سيتواصل معك لتأكيد المعاينة وتقديم عرض السعر.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <Navbar />
      <main id="main" className="pt-32 pb-20 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-road-500/15 text-road-400">
          <HiOutlineCheckCircle className="h-9 w-9" aria-hidden="true" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-balance">تم استلام طلبك بنجاح</h1>
        <p className="text-asphalt-300 leading-relaxed mb-8 text-pretty">
          شكراً لثقتك بشركة هدير الشرق للمقاولات العامة. إذا لم تفتح نافذة واتساب تلقائياً يمكنك الضغط على
          الزر أدناه لإرسال طلبك، وسيتواصل معك فريقنا لتأكيد موعد المعاينة وتقديم عرض السعر.
        </p>
        <ThankYouActions />
        <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/" className="text-road-400 hover:text-road-300 underline underline-offset-4">
            العودة للرئيسية
          </Link>
          <Link href="/services" className="text-road-400 hover:text-road-300 underline underline-offset-4">
            تصفح خدماتنا
          </Link>
          <Link href="/blog" className="text-road-400 hover:text-road-300 underline underline-offset-4">
            المدونة الهندسية
          </Link>
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
