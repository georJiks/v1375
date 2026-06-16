"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";
import { images } from "@/lib/images";

const destinationImages = [
  images.monastery,
  images.waterfalls,
  images.necropolis,
];

export function Beyond() {
  const { t } = useLanguage();

  return (
    <section id="beyond" className="scroll-mt-36 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <h2 className="section-title text-charcoal">{t.beyond.title}</h2>
          <p className="section-intro mt-6">{t.beyond.intro}</p>
        </ScrollReveal>

        <div className="mt-20 space-y-28">
          {t.beyond.destinations.map((destination, index) => (
            <ScrollReveal key={destination.name} delay={index * 120}>
              <article>
                <div className="group relative aspect-[21/9] overflow-hidden">
                  <Image
                    src={destinationImages[index]}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
                    sizes="100vw"
                  />
                </div>
                <div className="mt-10 max-w-3xl">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-stone">
                    {destination.fact}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-light text-charcoal md:text-4xl">
                    {destination.name}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-stone">
                    {destination.description}
                  </p>
                  <p className="mt-4 text-xs tracking-[0.12em] uppercase text-charcoal-soft/70">
                    {destination.distance}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <p className="mt-24 text-center font-serif text-2xl font-light italic text-charcoal md:text-3xl">
            {t.beyond.closing}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
