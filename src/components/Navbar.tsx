"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { translations, type Locale } from "@/lib/translations";
import { HiPhone } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar({ locale = "ar" }: { locale?: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const t = translations[locale];
  const dir = t.dir;

  const toggleLocale = () => {
    const nextLocale = locale === "ar" ? "en" : "ar";
    router.push(`${pathname}?lang=${nextLocale}`);
  };
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/#faq", label: t.faq.badge },
    { href: "/about", label: t.nav.about },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#") || href.startsWith("#")) {
      const id = href.split("#")[1];
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <nav
      dir={dir}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-asphalt-950/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" onClick={(e) => handleNavClick(e, "/")}>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-road-400 to-road-600 flex items-center justify-center transition-transform group-hover:scale-105 shadow-md shadow-road-500/25">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-asphalt-950" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Crane arm */}
              <path d="M6 2L6 4L18 4L18 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 4L12 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              {/* Crane cable */}
              <path d="M18 4L18 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="1.5 1"/>
              {/* Main building left */}
              <rect x="3" y="9" width="7" height="13" rx="0.5" fill="currentColor" opacity="0.9"/>
              {/* Building windows left */}
              <rect x="4.5" y="10.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              <rect x="7" y="10.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              <rect x="4.5" y="13.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              <rect x="7" y="13.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              <rect x="4.5" y="16.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              <rect x="7" y="16.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.5"/>
              {/* Door left */}
              <rect x="5.5" y="19.5" width="2" height="2.5" rx="0.3" fill="white" opacity="0.35"/>
              {/* Main building right (taller) */}
              <rect x="12" y="6" width="8" height="16" rx="0.5" fill="currentColor" opacity="1"/>
              {/* Building windows right */}
              <rect x="13.5" y="7.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="17" y="7.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="13.5" y="10.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="17" y="10.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="13.5" y="13.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="17" y="13.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="13.5" y="16.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              <rect x="17" y="16.5" width="1.5" height="1.5" rx="0.3" fill="white" opacity="0.45"/>
              {/* Door right */}
              <rect x="15" y="19" width="2" height="3" rx="0.3" fill="white" opacity="0.3"/>
            </svg>
          </div>
          <div className="hidden sm:block">
            <div className="text-sm md:text-base font-bold text-white leading-tight">
              {locale === "ar" ? "هدير الشرق" : "Hadeer Al Sharq"}
            </div>
            <div className="text-[10px] md:text-xs text-asphalt-400 leading-tight">
              {locale === "ar" ? "للمقاولات العامة" : "General Contracting"}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-4 py-2 text-sm font-medium text-asphalt-300 hover:text-road-400 transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Language Toggle */}
          <button
            onClick={toggleLocale}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-white/10 text-asphalt-300 hover:text-road-400 hover:border-road-500/30 transition-all"
            aria-label="Switch language"
          >
            {t.nav.switchLang}
          </button>

          {/* CTA - desktop */}
          <a
            href="tel:0565633240"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-road-500 to-road-600 text-asphalt-950 text-sm font-bold rounded-lg hover:from-road-400 hover:to-road-500 transition-all shadow-lg shadow-road-500/20"
          >
            <HiPhone className="w-4 h-4" />
            {t.cta.callNow}
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1">
              <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
              <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-asphalt-950/98 backdrop-blur-2xl transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-2 p-8 pt-12">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xl font-semibold text-asphalt-200 hover:text-road-400 transition-colors py-3"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 mt-8">
            <a
              href="tel:0565633240"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-road-500 to-road-600 text-asphalt-950 font-bold rounded-xl"
            >
              <HiPhone className="w-5 h-5" />
              {t.cta.callNow}
            </a>
            <a
              href="https://wa.me/966565633240"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-xl"
            >
              <FaWhatsapp className="w-5 h-5" />
              {t.cta.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
