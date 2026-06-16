"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { useBooking } from "@/lib/booking";

export function BookingModal() {
  const { t } = useLanguage();
  const { isOpen, closeBooking } = useBooking();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/50 px-4 backdrop-blur-sm"
      onClick={closeBooking}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <div
        className="w-full max-w-lg bg-ivory p-8 shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h2
              id="booking-title"
              className="font-serif text-3xl font-light text-charcoal"
            >
              {t.booking.title}
            </h2>
            <p className="mt-2 text-sm text-stone">{t.booking.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            className="text-2xl leading-none text-stone transition-opacity hover:opacity-60"
            aria-label={t.booking.close}
          >
            ×
          </button>
        </div>

        {submitted ? (
          <p className="py-8 text-center text-sm leading-relaxed text-stone">
            {t.booking.success}
          </p>
        ) : (
          <>
            <p className="mb-6 text-sm leading-relaxed text-stone">
              {t.booking.placeholder}
            </p>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.18em] uppercase text-stone">
                  {t.booking.checkIn}
                </span>
                <input
                  type="date"
                  className="w-full border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-charcoal"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] tracking-[0.18em] uppercase text-stone">
                  {t.booking.checkOut}
                </span>
                <input
                  type="date"
                  className="w-full border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-charcoal"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="mt-8 w-full bg-charcoal py-3.5 text-xs tracking-[0.14em] uppercase text-ivory transition-opacity hover:opacity-80"
            >
              {t.booking.confirm}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
