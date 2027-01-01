import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import {
  HiOutlineBookOpen,
  HiOutlineBuildingOffice2,
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineListBullet,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const ARTICLE_URL =
  "https://www.hadeer-alsharq.com/blog/engineering-consultancy-and-supervision-in-construction";
const ARTICLE_TITLE =
  "أهمية الاستشارات الهندسية والإشراف الفني في مشاريع المقاولات";
const ARTICLE_HEADLINE =
  "أهمية الاستشارات الهندسية والإشراف الفني في نجاح مشاريع المقاولات والبنية التحتية";
const ARTICLE_DESCRIPTION =
  "تعرف على أهمية الاستشارات الهندسية والإشراف الفني في نجاح مشاريع المقاولات والبنية التحتية، ودور التخطيط ومراقبة الجودة في تحسين نتائج التنفيذ.";
const ARTICLE_IMAGE = "https://www.hadeer-alsharq.com/29.jpeg";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "الاستشارات الهندسية",
    "الإشراف الهندسي",
    "مشاريع المقاولات",
    "البنية التحتية",
    "تنفيذ الطرق",
    "جودة المشاريع الإنشائية",
    "التخطيط الهندسي",
    "إدارة المشاريع الهندسية",
  ],
  alternates: {
    canonical: ARTICLE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    type: "article",
    url: ARTICLE_URL,
    locale: "ar_SA",
    siteName: "هدير الشرق للمقاولات العامة",
    publishedTime: "2026-12-17",
    modifiedTime: "2026-12-30",
    authors: ["م. عبدالرحمن فتحي"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 1200,
        height: 630,
        alt: ARTICLE_HEADLINE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    images: [ARTICLE_IMAGE],
  },
};

const tocItems = [
  { id: "intro", label: "مقدمة: لماذا لا يكفي التنفيذ وحده لنجاح المشروع؟" },
  { id: "meaning", label: "ما المقصود بالاستشارات الهندسية في مشاريع المقاولات؟" },
  { id: "supervision", label: "أهمية الإشراف الهندسي أثناء تنفيذ المشاريع" },
  { id: "roads-infrastructure", label: "العلاقة بين الاستشارات الهندسية ومشاريع الطرق والبنية التحتية" },
  { id: "cost-risk", label: "كيف يساهم التخطيط الهندسي الجيد في تقليل التكاليف والمخاطر؟" },
  { id: "choosing-office", label: "كيف تختار مكتب الاستشارات الهندسية المناسب؟" },
  { id: "integration", label: "التكامل بين المكتب الهندسي وشركة المقاولات" },
  { id: "conclusion", label: "خاتمة: منظومة متكاملة لنجاح المشاريع الإنشائية" },
];

export default function EngineeringConsultancyArticlePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${ARTICLE_URL}#article`,
        headline: ARTICLE_HEADLINE,
        description: ARTICLE_DESCRIPTION,
        image: ARTICLE_IMAGE,
        datePublished: "2026-12-17",
        dateModified: "2026-12-30",
        inLanguage: "ar-SA",
        articleSection: "الهندسة والبنية التحتية",
        author: {
          "@type": "Person",
          name: "م. عبدالرحمن فتحي",
          jobTitle: "مهندس ومستشار محتوى تقني",
          url: "https://www.hadeer-alsharq.com/about#team",
          worksFor: {
            "@type": "Organization",
            "@id": "https://www.hadeer-alsharq.com/#organization",
            name: "شركة هدير الشرق للمقاولات العامة",
            url: "https://www.hadeer-alsharq.com",
          },
        },
        publisher: {
          "@type": "Organization",
          "@id": "https://www.hadeer-alsharq.com/#organization",
          name: "شركة هدير الشرق للمقاولات العامة",
          url: "https://www.hadeer-alsharq.com",
          logo: {
            "@type": "ImageObject",
            url: "https://www.hadeer-alsharq.com/images/logo.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": ARTICLE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://www.hadeer-alsharq.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المدونة",
            item: "https://www.hadeer-alsharq.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: ARTICLE_HEADLINE,
            item: ARTICLE_URL,
          },
        ],
      },
    ],
  };

  return (
    <div dir="rtl" className="min-h-screen bg-asphalt-950 overflow-x-hidden relative text-white">
      <Navbar locale="ar" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main" className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="text-sm text-asphalt-400 mb-6" aria-label="Breadcrumb">
          <ol className="list-none p-0 flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-road-400 transition-colors">
                الرئيسية
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-road-400 transition-colors">
                المدونة
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-road-400 truncate max-w-[260px] sm:max-w-none" aria-current="page">
              أهمية الاستشارات الهندسية والإشراف الفني
            </li>
          </ol>
        </nav>

        {/* Hero Section */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-road-500/10 border border-road-500/20 text-road-400 text-xs font-semibold mb-4">
            <HiOutlineBookOpen className="w-4 h-4" />
            <span>مقال هندسي متخصص</span>
            <span aria-hidden="true">•</span>
            <span>الهندسة والبنية التحتية</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
            {ARTICLE_HEADLINE}
          </h1>

          <p className="text-base sm:text-lg text-asphalt-300 leading-relaxed mb-6">
            {ARTICLE_DESCRIPTION}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-asphalt-400 mb-4 pb-6 border-b border-white/5">
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineBuildingOffice2 className="w-4 h-4 text-road-400" />
              <span>إعداد: م. عبدالرحمن فتحي</span>
            </span>
            <span aria-hidden="true">|</span>
            <time dateTime="2026-12-17" className="inline-flex items-center gap-1.5">
              <HiOutlineCalendarDays className="w-4 h-4 text-road-400" />
              <span>نُشر في 17 ديسمبر 2026</span>
            </time>
            <span aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineCalendarDays className="w-4 h-4 text-road-400" />
              <span>
                آخر تحديث: <time dateTime="2026-12-30">30 ديسمبر 2026</time>
              </span>
            </span>
            <span aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <HiOutlineClock className="w-4 h-4 text-road-400" />
              <span>وقت القراءة: 7 دقائق</span>
            </span>
          </div>

          <p className="text-xs text-asphalt-400 mb-8">
            مراجعة فنية: الإدارة الهندسية بشركة هدير الشرق للمقاولات العامة
          </p>

          {/* Featured Image */}
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/29.jpeg"
              alt="أعمال البنية التحتية وتخطيط الطرق في مشاريع المقاولات"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-asphalt-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 right-4 left-4 text-xs sm:text-sm text-asphalt-200">
              التكامل بين التخطيط الهندسي الدقيق والتنفيذ الميداني يضمن استدامة مشاريع الطرق والبنية التحتية.
            </div>
          </div>
        </header>

        {/* Table of Contents */}
        <aside
          aria-label="جدول محتويات المقال"
          className="glass-card rounded-2xl p-6 mb-12 border border-white/10 bg-white/[0.02]"
        >
          <h2 className="inline-flex items-center gap-2 text-lg font-bold text-road-400 mb-4">
            <HiOutlineListBullet className="w-5 h-5" />
            <span>محتويات المقال</span>
          </h2>
          <nav>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-asphalt-300 list-decimal list-inside">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="hover:text-road-400 transition-colors underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Article Body */}
        <article className="space-y-10 text-asphalt-200 leading-relaxed text-base sm:text-[17px]">
          {/* Section 1 */}
          <section id="intro" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              1. مقدمة: لماذا لا يعتمد نجاح المشاريع الإنشائية على التنفيذ وحده؟
            </h2>
            <p>
              يظن البعض أن نجاح أي مشروع إنشائي أو مشروع بنية تحتية يتوقف فقط على توفر المعدات الثقيلة وفرق العمل في
              الموقع، غير أن الواقع الميداني يثبت أن التنفيذ مهما بلغت كفاءته يظل مرتبطًا ارتباطًا وثيقًا بجودة
              المدخلات الهندسية التي تسبقه وترافقه. فالمشروع الذي يبدأ دون دراسة فنية دقيقة أو مخططات متكاملة قد يواجه
              تعديلات متكررة، أو تعارضات بين شبكات المرافق، أو تراجعًا في كفاءة الطبقات الإنشائية بعد التشغيل.
            </p>
            <p>
              تبدأ العلاقة بين التخطيط الهندسي وجودة التنفيذ من لحظة تحويل متطلبات المالك أو الجهة المستفيدة إلى
              رسومات وجداول كميات ومواصفات فنية قابلة للتطبيق على أرض الواقع. وكلما كانت المخططات واضحة ومدروسة،
              تمكنت شركة المقاولات من برمجة مراحل العمل بدقة، وتوفير المواد المطابقة، والالتزام بالجدول الزمني دون
              مفاجآت ميدانية مكلفة.
            </p>
            <p>
              ولا يقل الإشراف الفني أهمية عن مرحلة التصميم؛ إذ يمثل حلقة الوصل التي تضمن ترجمة المخططات المعتمدة
              إلى واقع عملي سليم. فمن خلال المتابعة الهندسية المستمرة في مراحل التأسيس والردم والتمديدات والرصف، يتم
              التحقق من سلامة كل خطوة قبل الانتقال إلى المرحلة التالية، مما يحمي المشروع من الأخطاء المتراكمة ويرفع
              من عمره الافتراضي.
            </p>
          </section>

          {/* Section 2 */}
          <section id="meaning" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              2. ما المقصود بالاستشارات الهندسية في مشاريع المقاولات؟
            </h2>
            <p>
              تشير الاستشارات الهندسية إلى منظومة الخدمات الفنية والعلمية التي يقدمها مهندسون ومختصون لدراسة المشروع
              من جوانبه التخطيطية والتصميمية والفنية قبل التنفيذ وأثناءه. ولا يقتصر دور الاستشاري على إعداد الرسومات،
              بل يمتد ليشمل تقييم البدائل، وضبط المواصفات، والتحقق من ملاءمة الحلول المقترحة لطبيعة الموقع وهدفه
              التشغيلي.
            </p>

            <h3 className="text-xl font-bold text-road-400 pt-2">
              أبرز محاور الاستشارات الهندسية
            </h3>
            <ul className="list-disc pr-6 space-y-3 text-asphalt-300">
              <li>
                <strong className="text-white">الدراسات الهندسية الأولية:</strong> تشمل الرفع المساحي للموقع، ودراسة
                التربة والطبقات الجيوتقنية، وتقييم الأحمال المرورية أو الإنشائية المتوقعة، لتأسيس قرارات التصميم على
                بيانات دقيقة.
              </li>
              <li>
                <strong className="text-white">التخطيط والتصميم الهندسي:</strong> إعداد المخططات المعمارية والإنشائية
                ومخططات الطرق والمرافق وفق الكودات المعتمدة، مع تحديد المناسيب والميول وسماكات الطبقات بدقة.
              </li>
              <li>
                <strong className="text-white">دراسة المتطلبات الفنية والمواصفات:</strong> صياغة كراسة المواصفات
                الفنية وجداول الكميات التي تحدد نوعية المواد، ومعايير الاختبارات المعملية والميدانية، واشتراطات
                السلامة المهنية.
              </li>
              <li>
                <strong className="text-white">التنسيق بين التخصصات الهندسية:</strong> المواءمة بين أعمال المدني
                والطرق والميكانيكا والكهرباء والمياه والصرف، بحيث لا تتعارض المسارات أو المناسيب عند بدء التنفيذ في
                الموقع.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="supervision" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              3. أهمية الإشراف الهندسي أثناء تنفيذ المشاريع
            </h2>
            <p>
              يُعد الإشراف الهندسي صمام الأمان الحقيقي في موقع العمل، لأنه ينقل المعايير النظرية من المكتب إلى
              الميدان. فمهما كانت المخططات متقنة، فإن غياب الرقابة الفنية اليومية قد يؤدي إلى تباين في طرق التنفيذ أو
              تساهل في ضبط الجودة.
            </p>
            <div className="glass-card rounded-2xl p-6 border-r-4 border-road-500 bg-white/[0.02]">
              <h3 className="inline-flex items-center gap-2 text-lg font-bold text-road-400 mb-3">
                <HiOutlineCheckCircle className="w-5 h-5 shrink-0" />
                <span>ماذا يحقق الإشراف الفني الفعّال في الموقع؟</span>
              </h3>
              <ul className="list-disc pr-5 space-y-2.5 text-asphalt-300 text-sm sm:text-base">
                <li>
                  <strong className="text-white">متابعة مطابقة الأعمال للمخططات والمواصفات:</strong> مراجعة مناسيب
                  الحفر والردم، وسماكات الطبقات، وأقطار الأنابيب، وميول التصريف قبل اعتماد أي بند.
                </li>
                <li>
                  <strong className="text-white">مراقبة جودة المواد والاختبارات:</strong> التحقق من شهادات الاعتماد
                  للمواد الموردة، ومتابعة اختبارات الدمك والخرسانة والأسفلت في المختبرات المعتمدة.
                </li>
                <li>
                  <strong className="text-white">اكتشاف الأخطاء مبكرًا:</strong> رصد أي انحراف فني في مراحله الأولى
                  ومعالجته فورًا قبل أن يتفاقم أو يُغطى بطبقات لاحقة يصعب تداركها.
                </li>
                <li>
                  <strong className="text-white">تنظيم مراحل العمل والتنسيق بين الأطراف:</strong> توثيق الملاحظات عبر
                  تقارير دورية واضحة، وتسهيل التواصل بين المالك والمقاول والمختصين لحل العوائق الميدانية بسرعة.
                </li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section id="roads-infrastructure" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              4. العلاقة بين الاستشارات الهندسية ومشاريع الطرق والبنية التحتية
            </h2>
            <p>
              تكتسب الاستشارات الهندسية أهمية مضاعفة في مشاريع الطرق وأعمال البنية التحتية؛ لأنها مشاريع ممتدة
              جغرافيًا وتتعرض لظروف بيئية ومناخية وأحمال مرورية مستمرة. فأي خلل في التأسيس أو التصميم لا يظهر أثره
              مؤقتًا فحسب، بل ينعكس مباشرة على سلامة الحركة المرورية وعمر الطريق والشبكات الأرضية.
            </p>
            <p>
              في شركة هدير الشرق للمقاولات العامة، نلمس يوميًا خلال تنفيذ{" "}
              <Link
                href="/services/infrastructure-works"
                className="text-road-400 hover:text-road-300 underline underline-offset-4"
              >
                مشاريع البنية التحتية
              </Link>{" "}
              و{" "}
              <Link
                href="/services/asphalt-paving"
                className="text-road-400 hover:text-road-300 underline underline-offset-4"
              >
                أعمال سفلتة الطرق
              </Link>{" "}
              كيف يسهم الإعداد الهندسي المتقن في سلاسة التنفيذ الميداني ورفع جودة المخرجات النهائية، وذلك عبر عدة
              جوانب رئيسية:
            </p>
            <ul className="list-disc pr-6 space-y-3 text-asphalt-300">
              <li>
                <strong className="text-white">الدراسات الأولية للموقع:</strong> تحديد حدود الطريق أو المخطط، وحصر
                الخدمات القائمة تحت الأرض، وتقييم مسارات الحركة والمداخل والمخارج قبل بدء الحفر.
              </li>
              <li>
                <strong className="text-white">طبيعة التربة والتضاريس:</strong> تختلف معالجة التربة الصخرية أو
                الجبلية عن التربة الرملية أو السبخية، وتحدد الدراسة الجيوتقنية عمق الإحلال المطلوب ونوعية مواد الردم
                وعدد طبقات الدمك المناسبة.
              </li>
              <li>
                <strong className="text-white">أنظمة تصريف المياه والسيول:</strong> تصميم الميول العرضية والطولية
                للطرق وقنوات التصريف والعبارات الخرسانية يمنع تجمع مياه الأمطار، وهو ما يحمي طبقات الأساس والأسفلت
                من التلف المبكر والهبوطات.
              </li>
              <li>
                <strong className="text-white">تخطيط الطرق وأعمال الرصف والسفلتة:</strong> اختيار الخلطة الأسفلتية
                الملائمة لدرجات الحرارة وأحمال المركبات، وتحديد سماكة طبقة الأساس والرابطة والطبقة السطحية، مع
                تخطيط العلامات المرورية والإرشادية بدقة.
              </li>
              <li>
                <strong className="text-white">التنسيق بين التصميم والتنفيذ:</strong> عندما تتكامل الرؤية التصميمية
                مع خبرة المقاول الميدانية، يصبح التعامل مع العوائق الطارئة أو تعديلات المناسيب أكثر مرونة ودقة دون
                الإخلال بالمعايير الهندسية.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="cost-risk" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              5. كيف يساهم التخطيط الهندسي الجيد في تقليل التكاليف والمخاطر؟
            </h2>
            <p>
              قد ينظر البعض إلى تكلفة الاستشارات الهندسية والإشراف على أنها عبء إضافي على ميزانية المشروع، بينما
              تُظهر التجربة العملية أن التخطيط الجيد هو الأداة الأكثر فاعلية لضبط الإنفاق وحماية رأس المال. فالكلفة
              الحقيقية التي تستنزف المشاريع لا تأتي من الدراسات المسبقة، بل من الأخطاء التنفيذية والتوقفات غير
              المخطط لها.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-card rounded-xl p-5 border border-white/10">
                <h3 className="text-base font-bold text-road-400 mb-2">تجنب إعادة تنفيذ الأعمال</h3>
                <p className="text-sm text-asphalt-300">
                  التحقق من المناسيب والاختبارات قبل الصب أو السفلتة يمنع هدم الأعمال المعيبة أو إزالة طبقات أسفلت
                  غير مطابقة، مما يوفر الوقت والمواد.
                </p>
              </div>
              <div className="glass-card rounded-xl p-5 border border-white/10">
                <h3 className="text-base font-bold text-road-400 mb-2">تقليل الأخطاء الفنية والتعارضات</h3>
                <p className="text-sm text-asphalt-300">
                  مراجعة المخططات والتنسيق بين الشبكات الأرضية قبل الحفر يحد من كسر الخطوط القائمة أو الحاجة إلى
                  تعديلات مسار طارئة.
                </p>
              </div>
              <div className="glass-card rounded-xl p-5 border border-white/10">
                <h3 className="text-base font-bold text-road-400 mb-2">تحسين إدارة الموارد والجدول الزمني</h3>
                <p className="text-sm text-asphalt-300">
                  حصر الكميات بدقة يساعد في توريد المواد في وقتها المناسب، وتوزيع المعدات والعمالة بكفاءة، وتقليل
                  فترات التوقف.
                </p>
              </div>
              <div className="glass-card rounded-xl p-5 border border-white/10">
                <h3 className="text-base font-bold text-road-400 mb-2">رفع كفاءة المشروع واستدامته</h3>
                <p className="text-sm text-asphalt-300">
                  الالتزام بالمواصفات القياسية يقلل من الحاجة إلى أعمال{" "}
                  <Link
                    href="/services/road-maintenance"
                    className="text-road-400 hover:text-road-300 underline underline-offset-4"
                  >
                    صيانة وإصلاح الطرق
                  </Link>{" "}
                  المتكررة على المدى المتوسط والطويل.
                </p>
              </div>
            </div>
          </section>

          {/* Section 6 */}
          <section id="choosing-office" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              6. كيف تختار مكتب الاستشارات الهندسية المناسب؟
            </h2>
            <p>
              اختيار الجهة الاستشارية المناسبة يمثل قرارًا محوريًا يؤثر على مسار المشروع منذ يومه الأول وحتى مرحلة
              التسليم النهائي. ولتقييم الخيارات المتاحة بموضوعية، يُنصح بالتركيز على مجموعة من المعايير العملية التي
              تضمن كفاءة الأداء ووضوح المسؤوليات:
            </p>
            <ul className="list-disc pr-6 space-y-3 text-asphalt-300">
              <li>
                <strong className="text-white">الخبرة الفعلية في نوع المشروع:</strong> التأكد من أن المكتب يمتلك
                خبرة عملية في مشاريع مماثلة سواء في المباني أو الطرق أو شبكات البنية التحتية، وفهمه للتحديات
                المحلية وطبيعة التربة والمناخ.
              </li>
              <li>
                <strong className="text-white">تكامل التخصصات الهندسية:</strong> وجود كوادر متخصصة في الهندسة
                المدنية والإنشائية والمساحة والطرق والمرافق يسهل حل المشكلات دون الاعتماد على حلول مجزأة.
              </li>
              <li>
                <strong className="text-white">التراخيص والاعتمادات النظامية:</strong> التحقق من السجلات والتراخيص
                المهنية المعتمدة من الجهات المختصة، والالتزام بالأنظمة والاشتراطات البلدية والهندسية المعمول بها.
              </li>
              <li>
                <strong className="text-white">الكفاءة في الإشراف وإدارة المشاريع:</strong> لا تكفي القدرة على
                التصميم؛ بل يجب أن يمتلك المكتب آليات واضحة لمتابعة الموقع، واعتماد المواد، ومراقبة الجداول الزمنية.
              </li>
              <li>
                <strong className="text-white">وضوح نطاق العمل والتقارير الدورية:</strong> تحديد مخرجات العمل، وعدد
                الزيارات الميدانية، ونوعية التقارير الفنية التي يتسلمها المالك لمتابعة التقدم الفعلي بدقة.
              </li>
            </ul>
            <p>
              عند البحث عن جهة متخصصة في الخدمات الهندسية، من المهم مراجعة نطاق الخدمات والخبرات المتاحة، ويمكن
              التعرف على{" "}
              <a
                href="https://www.ardonoffice.com/ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-road-400 hover:text-road-300 underline underline-offset-4 font-semibold"
              >
                خدمات الاستشارات والإشراف الهندسي
              </a>{" "}
              التي يقدمها مكتب أرضون في جدة من خلال موقعه الرسمي.
            </p>
          </section>

          {/* Section 7 */}
          <section id="integration" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              7. التكامل بين المكتب الهندسي وشركة المقاولات
            </h2>
            <p>
              العلاقة بين المكتب الاستشاري وشركة المقاولات ليست علاقة تضاد، بل هي شراكة مهنية تهدف في المقام الأول
              إلى إنجاز المشروع بأعلى جودة ممكنة ووفق الميزانية والوقت المحددين. ويقوم هذا التكامل على وضوح الأدوار
              والاحترام المتبادل للمعايير الفنية.
            </p>
            <p>
              يتولى المكتب الهندسي إعداد التصميمات، وتدقيق المخططات التنفيذية، ومراجعة عينات المواد، والإشراف على
              جودة التنفيذ واعتماد المراحل. في المقابل، تلتزم شركة المقاولات بتوفير الكوادر المؤهلة والمعدات
              المناسبة، وتنفيذ الأعمال طبقًا للمواصفات المعتمدة، وإعداد المخططات التنفيذية (Shop Drawings) وتقديم
              طلبات الفحص والاستلام في مواعيدها.
            </p>
            <p>
              وعندما يسود التنسيق الفني المباشر والشفافية في مشاركة البيانات والاختبارات المعملية، تصبح معالجة أي
              تحدٍ ميداني عملية سريعة ومنظمة. وهذا ما تحرص عليه شركة هدير الشرق في مختلف{" "}
              <Link
                href="/projects"
                className="text-road-400 hover:text-road-300 underline underline-offset-4"
              >
                مشاريع الطرق والمقاولات
              </Link>{" "}
              التي تنفذها، حيث يُنظر إلى الملاحظات الهندسية كأداة لتحسين الجودة وضمان استدامة العمل.
            </p>
          </section>

          {/* Section 8 */}
          <section id="conclusion" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              8. خاتمة: منظومة متكاملة لنجاح المشاريع الإنشائية
            </h2>
            <p>
              إن نجاح مشاريع المقاولات والطرق والبنية التحتية لا يتحقق بعنصر واحد بمعزل عن بقية العناصر، بل هو ثمرة
              منظومة مترابطة تبدأ بالتخطيط الهندسي المدروس، وتمر بالاستشارات الدقيقة والتصميم المتوافق مع طبيعة
              الموقع، وتستمر عبر الإشراف الفني الصارم أثناء التنفيذ، وتكتمل بوجود مقاول متخصص يمتلك الخبرة والمعدات
              اللازمة لتحويل المخططات إلى واقع متين ومستدام.
            </p>
            <p>
              الاستثمار في هذه المنظومة المتكاملة يحفظ للمالك جودة منشأته أو مشروعه، ويقلل من الهدر المالي والفني،
              ويرفع من كفاءة البنية التحتية على المدى الطويل. وإذا كنت تخطط لتنفيذ مشروع طرق أو بنية تحتية أو
              سفلتة، يمكنك استكشاف{" "}
              <Link
                href="/services"
                className="text-road-400 hover:text-road-300 underline underline-offset-4"
              >
                خدمات هدير الشرق للمقاولات العامة
              </Link>{" "}
              أو التواصل مع فريقنا لمناقشة متطلبات التنفيذ الميداني.
            </p>
          </section>
        </article>

        {/* Related Internal Links */}
        <section className="mt-16 border-t border-white/5 pt-12">
          <h2 className="text-xl font-bold text-white mb-6 text-center">
            روابط ذات صلة في موقع هدير الشرق
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/services/infrastructure-works"
              className="px-5 py-3 rounded-xl bg-asphalt-900 border border-white/5 hover:border-road-500/30 text-asphalt-200 hover:text-road-400 text-sm font-semibold transition-all"
            >
              أعمال البنية التحتية
            </Link>
            <Link
              href="/services/asphalt-paving"
              className="px-5 py-3 rounded-xl bg-asphalt-900 border border-white/5 hover:border-road-500/30 text-asphalt-200 hover:text-road-400 text-sm font-semibold transition-all"
            >
              سفلتة الطرق بجدة
            </Link>
            <Link
              href="/services/road-maintenance"
              className="px-5 py-3 rounded-xl bg-asphalt-900 border border-white/5 hover:border-road-500/30 text-asphalt-200 hover:text-road-400 text-sm font-semibold transition-all"
            >
              صيانة وإصلاح الطرق
            </Link>
            <Link
              href="/projects"
              className="px-5 py-3 rounded-xl bg-asphalt-900 border border-white/5 hover:border-road-500/30 text-asphalt-200 hover:text-road-400 text-sm font-semibold transition-all"
            >
              معرض المشاريع
            </Link>
          </div>
        </section>
      </main>

      <Footer locale="ar" />
      <FloatingButtons locale="ar" />
    </div>
  );
}
