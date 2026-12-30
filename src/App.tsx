import { useState, useCallback } from 'react';
import { recordConversionIntent, type BookingIntent, type PolicyKey } from './config/siteConfig';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { TreatmentsSection } from './components/sections/TreatmentsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { TherapistsSection } from './components/sections/TherapistsSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { PackagesGiftCards } from './components/sections/PackagesGiftCards';
import { ClinicLocationSection } from './components/sections/ClinicLocationSection';
import { Footer } from './components/sections/Footer';
import { MobileStickyBar } from './components/sections/MobileStickyBar';
import { BookingModal, PolicyModal } from './components/ui/BookingModal';

export default function App() {
  const [bookingIntent, setBookingIntent] = useState<BookingIntent | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const handleBook = useCallback((intent: BookingIntent) => {
    recordConversionIntent(`booking_intent_${intent.category}`);
    if (intent.targetUrl && intent.targetUrl.trim().length > 0) {
      window.location.assign(intent.targetUrl);
      return;
    }
    setBookingIntent(intent);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#62615C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#F9C349] focus:text-[#1E1810] focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header onBook={handleBook} />

      <main id="main-content" className="flex-1">
        <HeroSection onBook={handleBook} />
        <TreatmentsSection onBook={handleBook} />
        <AboutSection />
        <ApproachSection onBook={handleBook} />
        <TherapistsSection onBook={handleBook} />
        <ReviewsSection onBook={handleBook} />
        <PackagesGiftCards onBook={handleBook} />
        <ClinicLocationSection onBook={handleBook} onOpenPolicy={setActivePolicy} />
      </main>

      <Footer onBook={handleBook} onOpenPolicy={setActivePolicy} />

      <MobileStickyBar onBook={handleBook} />

      <BookingModal intent={bookingIntent} onClose={() => setBookingIntent(null)} />
      <PolicyModal policyKey={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
