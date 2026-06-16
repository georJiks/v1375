"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { heroVideo, images } from "@/lib/images";

export function Hero() {
  const { t } = useLanguage();
  const [slide, setSlide] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % images.hero.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <div className="absolute inset-0">
        {images.hero.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
              index === slide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={index === 0}
              className="object-cover scale-105"
              sizes="100vw"
            />
          </div>
        ))}

        <video
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          poster={images.heroPoster}
          onCanPlay={() => setVideoReady(true)}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <p className="mb-4 text-xs tracking-[0.35em] uppercase opacity-80">
          Vysota 1375
        </p>
        <h1 className="font-serif text-5xl font-light tracking-wide sm:text-6xl md:text-7xl">
          Vysota 1375
        </h1>
        <p className="mt-6 max-w-md text-sm tracking-[0.2em] uppercase opacity-90 sm:text-base">
          {t.hero.tagline}
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center text-white/70">
        <p className="mb-3 text-[10px] tracking-[0.25em] uppercase">
          {t.hero.scroll}
        </p>
        <div className="mx-auto h-8 w-px animate-pulse bg-white/50" />
      </div>
    </section>
  );
}
