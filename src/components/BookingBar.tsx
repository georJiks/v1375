"use client";

import { type ReactNode, useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { useBooking } from "@/lib/booking";

export function BookingBar() {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const [visible, setVisible] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("section");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.1 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <div
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          visible
            ? "top-0 translate-y-[72px] opacity-100"
            : "top-0 -translate-y-full opacity-0 pointer-events-none"
        }`}
        aria-hidden={!visible}
      >
        <div className="border-b border-border bg-ivory/97 backdrop-blur-md shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-3 lg:px-10">
            <div className="hidden items-end gap-4 lg:flex">
              <BookingField label={t.booking.checkIn}>
                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-sm text-charcoal outline-none"
                />
              </BookingField>
              <BookingField label={t.booking.checkOut}>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || today}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-sm text-charcoal outline-none"
                />
              </BookingField>
              <BookingField label={t.booking.guests}>
                <div className="flex items-center gap-3 text-sm">
                  <GuestStepper
                    label={t.booking.adults}
                    value={adults}
                    min={1}
                    onChange={setAdults}
                  />
                  <GuestStepper
                    label={t.booking.children}
                    value={children}
                    min={0}
                    onChange={setChildren}
                  />
                </div>
              </BookingField>
              <button
                type="button"
                onClick={openBooking}
                className="ml-auto shrink-0 bg-charcoal px-8 py-3 text-xs tracking-[0.14em] uppercase text-ivory transition-opacity duration-300 hover:opacity-80"
              >
                {t.booking.checkAvailability}
              </button>
            </div>

            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="flex w-full items-center justify-between py-1"
              >
                <span className="text-xs tracking-[0.14em] uppercase text-charcoal-soft">
                  {t.booking.checkAvailability}
                </span>
                <span className="text-charcoal">{expanded ? "−" : "+"}</span>
              </button>
              {expanded && (
                <div className="mt-3 space-y-3 border-t border-border pt-3">
                  <BookingField label={t.booking.checkIn}>
                    <input
                      type="date"
                      value={checkIn}
                      min={today}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-transparent text-sm text-charcoal outline-none"
                    />
                  </BookingField>
                  <BookingField label={t.booking.checkOut}>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || today}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-transparent text-sm text-charcoal outline-none"
                    />
                  </BookingField>
                  <div className="flex gap-4">
                    <GuestStepper
                      label={t.booking.adults}
                      value={adults}
                      min={1}
                      onChange={setAdults}
                    />
                    <GuestStepper
                      label={t.booking.children}
                      value={children}
                      min={0}
                      onChange={setChildren}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={openBooking}
                    className="w-full bg-charcoal py-3 text-xs tracking-[0.14em] uppercase text-ivory"
                  >
                    {t.booking.book}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div
          className={`fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-ivory/97 backdrop-blur-md transition-transform duration-500 ${
            visible ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <button
            type="button"
            onClick={openBooking}
            className="w-full py-4 text-xs tracking-[0.14em] uppercase text-charcoal"
          >
            {t.booking.checkAvailability}
          </button>
        </div>
      </div>
    </>
  );
}

function BookingField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-[140px] flex-1 border-r border-border px-4 last:border-r-0">
      <p className="mb-1 text-[10px] tracking-[0.18em] uppercase text-stone">
        {label}
      </p>
      {children}
    </div>
  );
}

function GuestStepper({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] tracking-[0.1em] uppercase text-stone">
        {label}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-6 w-6 items-center justify-center border border-border text-charcoal"
        aria-label={`Decrease ${label}`}
      >
        −
      </button>
      <span className="w-4 text-center text-sm">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="flex h-6 w-6 items-center justify-center border border-border text-charcoal"
        aria-label={`Increase ${label}`}
      >
        +
      </button>
    </div>
  );
}
