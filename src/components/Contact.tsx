"use client";

import { FormEvent, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";

export function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-36 bg-ivory-dark py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <h2 className="section-title text-charcoal">{t.contact.title}</h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-24">
          <ScrollReveal delay={100}>
            <div className="space-y-6 text-sm text-stone">
              <p>
                <a
                  href={`tel:${t.contact.phone.replace(/\s/g, "")}`}
                  className="text-charcoal transition-opacity hover:opacity-60"
                >
                  {t.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${t.contact.email}`}
                  className="text-charcoal transition-opacity hover:opacity-60"
                >
                  {t.contact.email}
                </a>
              </p>
              <p className="leading-relaxed">{t.contact.address}</p>
              <div className="pt-4">
                <p className="mb-2 text-[10px] tracking-[0.18em] uppercase text-charcoal-soft">
                  {t.contact.arrival}
                </p>
                <p className="leading-relaxed">{t.about.directions}</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            {sent ? (
              <p className="py-8 text-sm text-stone">{t.contact.form.sent}</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-[10px] tracking-[0.18em] uppercase text-stone">
                    {t.contact.form.name}
                  </span>
                  <input
                    type="text"
                    required
                    className="w-full border-b border-border bg-transparent py-2 text-sm outline-none focus:border-charcoal"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[10px] tracking-[0.18em] uppercase text-stone">
                    {t.contact.form.email}
                  </span>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-border bg-transparent py-2 text-sm outline-none focus:border-charcoal"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[10px] tracking-[0.18em] uppercase text-stone">
                    {t.contact.form.message}
                  </span>
                  <textarea
                    required
                    rows={4}
                    className="w-full resize-none border-b border-border bg-transparent py-2 text-sm outline-none focus:border-charcoal"
                  />
                </label>
                <button
                  type="submit"
                  className="bg-charcoal px-8 py-3 text-xs tracking-[0.14em] uppercase text-ivory transition-opacity hover:opacity-80"
                >
                  {t.contact.form.send}
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
