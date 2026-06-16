"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const navItems = [
  { key: "accommodation" as const, href: "#accommodation" },
  { key: "restaurant" as const, href: "#restaurant" },
  { key: "beyond" as const, href: "#beyond" },
  { key: "about" as const, href: "#about" },
  { key: "reviews" as const, href: "#reviews" },
  { key: "contact" as const, href: "#contact" },
];

export function Header() {
  const { t, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href="/"
          className={`font-serif text-xl tracking-[0.15em] uppercase transition-colors duration-500 ${
            scrolled ? "text-charcoal" : "text-white"
          }`}
        >
          Vysota 1375
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className={`text-xs tracking-[0.14em] uppercase transition-colors duration-300 hover:opacity-60 ${
                scrolled ? "text-charcoal-soft" : "text-white/90"
              }`}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={toggleLocale}
            className={`text-xs tracking-[0.14em] uppercase transition-colors duration-300 hover:opacity-60 ${
              scrolled ? "text-charcoal-soft" : "text-white/90"
            }`}
            aria-label="Toggle language"
          >
            {locale === "ru" ? "EN" : "RU"}
          </button>
          <a
            href={`tel:${t.contact.phone.replace(/\s/g, "")}`}
            className={`hidden text-xs tracking-[0.1em] transition-colors duration-300 hover:opacity-60 sm:block ${
              scrolled ? "text-charcoal-soft" : "text-white/90"
            }`}
          >
            {t.contact.phone}
          </a>
          <button
            type="button"
            className={`lg:hidden ${scrolled ? "text-charcoal" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
              <line
                x1="0"
                y1="1"
                x2="22"
                y2="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line
                x1="0"
                y1="7"
                x2="22"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <line
                x1="0"
                y1="13"
                x2="22"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-border bg-ivory px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-[0.12em] uppercase text-charcoal-soft"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
