"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const footerLinks = [
  { key: "accommodation" as const, href: "#accommodation" },
  { key: "restaurant" as const, href: "#restaurant" },
  { key: "beyond" as const, href: "#beyond" },
  { key: "about" as const, href: "#about" },
  { key: "contact" as const, href: "#contact" },
];

export function Footer() {
  const { t, locale, toggleLocale } = useLanguage();

  return (
    <footer className="border-t border-border bg-ivory py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-serif text-xl tracking-[0.12em] uppercase text-charcoal">
              Vysota 1375
            </p>
            <p className="mt-3 text-sm text-stone">{t.contact.address}</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-xs tracking-[0.12em] uppercase text-stone transition-opacity hover:opacity-60"
              >
                {t.nav[link.key]}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-opacity hover:opacity-60">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="transition-opacity hover:opacity-60">
              {t.footer.terms}
            </Link>
            <button
              type="button"
              onClick={toggleLocale}
              className="tracking-[0.12em] uppercase transition-opacity hover:opacity-60"
            >
              {locale === "ru" ? "English" : "Русский"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
