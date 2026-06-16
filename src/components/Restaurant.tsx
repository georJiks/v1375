"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";
import { images } from "@/lib/images";

export function Restaurant() {
  const { t } = useLanguage();

  return (
    <section id="restaurant" className="scroll-mt-36 bg-ivory-dark py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <h2 className="section-title text-charcoal">{t.restaurant.title}</h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="relative mt-14 aspect-[21/9] overflow-hidden">
            <Image
              src={images.restaurantMain}
              alt={t.restaurant.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal delay={150}>
            <p className="text-base leading-relaxed text-stone">{t.restaurant.intro}</p>
            <p className="mt-6 text-base leading-relaxed text-stone">
              {t.restaurant.atmosphere}
            </p>
            <p className="mt-8 text-xs tracking-[0.12em] uppercase text-charcoal-soft/70">
              {t.restaurant.hours}
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <a href="#" className="editorial-link">
                {t.restaurant.menu}
              </a>
              <a
                href={`tel:${t.contact.phone.replace(/\s/g, "")}`}
                className="editorial-link"
              >
                {t.restaurant.reserve}
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="group relative aspect-[4/5] overflow-hidden">
              <Image
                src={images.restaurantSecondary}
                alt={t.restaurant.title}
                fill
                className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
