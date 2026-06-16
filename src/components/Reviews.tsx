"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";

export function Reviews() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="scroll-mt-36 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <h2 className="section-title text-charcoal">{t.reviews.title}</h2>
        </ScrollReveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {t.reviews.quotes.map((quote, index) => (
            <ScrollReveal key={quote.author} delay={index * 120}>
              <blockquote className="flex h-full flex-col justify-between">
                <p className="font-serif text-xl font-light leading-relaxed text-charcoal md:text-2xl">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-8 text-xs tracking-[0.12em] uppercase text-stone">
                  {quote.author}
                  <span className="mx-2">·</span>
                  {quote.origin}
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-16 text-center">
            <a
              href="https://ostrovok.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              {t.reviews.more}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
