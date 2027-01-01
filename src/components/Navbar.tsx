"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { translations, type Locale } from "@/lib/translations";
import Logo from "@/components/Logo";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/site";
import { HiPhone } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar({ locale = "ar" }: { locale?: Locale }) {
  const t = translations[locale];
  const dir = t.dir;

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
    { href: "/services/asphalt-paving/pricing", label: locale === "ar" ? "عرض السعر" : "Get a Quote" },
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
        <Link href="/" className="flex items-center gap-2 group" aria-label="هدير الشرق للمقاولات العامة — الرئيسية" onClick={(e) => handleNavClick(e, "/")}>
          <Logo locale={locale} />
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
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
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
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-16 bg-asphalt-950/98 backdrop-blur-2xl transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto visible" : "opacity-0 pointer-events-none invisible"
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
              href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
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
