import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Высота 1375 — премиальный комплекс в Осетии",
  description:
    "Гостиничный комплекс на высоте 1375 м в селе Даргавс. Проживание, ресторан и путешествия к самым знаковым местам Северной Осетии.",
  openGraph: {
    title: "Vysota 1375",
    description:
      "Premium hospitality complex at 1,375 metres in Dargavs, North Ossetia.",
    type: "website",
    locale: "ru_RU",
    alternateLocale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Vysota 1375",
  description:
    "Premium hospitality complex at 1,375 metres in Dargavs, North Ossetia.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tagaurskaya St., 21a",
    addressLocality: "Dargavs",
    addressRegion: "North Ossetia–Alania",
    postalCode: "363128",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 42.818,
    longitude: 44.589,
  },
  starRating: {
    "@type": "Rating",
    ratingValue: "5",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Restaurant" },
    { "@type": "LocationFeatureSpecification", name: "Mountain view" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
