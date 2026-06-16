"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";
import { useBooking } from "@/lib/booking";
import { images } from "@/lib/images";

const roomImages = [images.standard, images.superior, images.suite];

export function Accommodation() {
  const { t } = useLanguage();
  const { openBooking } = useBooking();

  return (
    <section id="accommodation" className="scroll-mt-36 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <h2 className="section-title text-charcoal">{t.accommodation.title}</h2>
          <p className="section-intro mt-6">{t.accommodation.intro}</p>
        </ScrollReveal>

        <div className="mt-20 space-y-24">
          {t.accommodation.rooms.map((room, index) => (
            <ScrollReveal key={room.name} delay={index * 100}>
              <article
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={roomImages[index]}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-light text-charcoal md:text-4xl">
                    {room.name}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed text-stone">
                    {room.description}
                  </p>
                  <p className="mt-4 text-xs tracking-[0.12em] uppercase text-charcoal-soft/70">
                    {room.detail}
                  </p>
                  <button
                    type="button"
                    onClick={openBooking}
                    className="editorial-link mt-8"
                  >
                    {t.accommodation.cta}
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
