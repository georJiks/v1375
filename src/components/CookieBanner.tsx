"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("vysota-cookies");
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("vysota-cookies", "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 z-30 mx-auto max-w-lg border border-border bg-ivory/95 p-4 shadow-lg backdrop-blur-sm lg:bottom-6 lg:left-auto lg:right-6">
      <p className="text-xs leading-relaxed text-stone">{t.cookie.text}</p>
      <button
        type="button"
        onClick={accept}
        className="mt-3 text-xs tracking-[0.12em] uppercase text-charcoal transition-opacity hover:opacity-60"
      >
        {t.cookie.accept}
      </button>
    </div>
  );
}
