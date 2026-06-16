import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BookingBar } from "@/components/BookingBar";
import { BookingModal } from "@/components/BookingModal";
import { Accommodation } from "@/components/Accommodation";
import { Restaurant } from "@/components/Restaurant";
import { Beyond } from "@/components/Beyond";
import { About } from "@/components/About";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { LanguageProvider } from "@/lib/i18n";
import { BookingProvider } from "@/lib/booking";

export default function Home() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <Header />
        <main className="pb-16 lg:pb-0">
          <Hero />
          <BookingBar />
          <Accommodation />
          <Restaurant />
          <Beyond />
          <About />
          <Reviews />
          <Contact />
        </main>
        <Footer />
        <BookingModal />
        <CookieBanner />
      </BookingProvider>
    </LanguageProvider>
  );
}
