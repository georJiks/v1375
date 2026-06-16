"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";
import { images } from "@/lib/images";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-36 bg-ivory-dark py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <h2 className="section-title text-charcoal">{t.about.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-stone">
              {t.about.description}
            </p>
            <div className="mt-10 space-y-3 text-sm text-stone">
              <p>{t.about.location}</p>
              <p>{t.about.altitude}</p>
              <p>{t.about.checkIn}</p>
              <p>{t.about.checkOut}</p>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-stone">
              {t.about.directions}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="group relative aspect-[4/3] overflow-hidden">
              <Image
                src={images.about}
                alt={t.about.title}
                fill
                className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-6 aspect-[16/7] overflow-hidden border border-border bg-ivory">
              <iframe
                title="Map"
                src="https://yandex.ru/map-widget/v1/?ll=44.589%2C42.818&z=12&l=map"
                className="h-full w-full grayscale-[30%]"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
