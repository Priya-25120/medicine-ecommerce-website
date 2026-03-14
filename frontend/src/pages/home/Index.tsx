import HeroSection from "./_components/HeroSection.tsx";
import FeaturedSection from "./_components/FeaturedSection.tsx";
import CategoriesSection from "./_components/CategoriesSection.tsx";
import BestSellersSection from "./_components/BestSellersSection.tsx";
import WhyChooseUsSection from "./_components/WhyChooseUsSection.tsx";
import TestimonialsSection from "./_components/TestimonialsSection.tsx";
import HealthTipsSection from "./_components/HealthTipsSection.tsx";
import NewsletterSection from "./_components/NewsletterSection.tsx";
import TrustBadges from "./_components/TrustBadges.tsx";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <TrustBadges />
      <FeaturedSection />
      <CategoriesSection />
      <BestSellersSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <HealthTipsSection />
      <NewsletterSection />
    </div>
  );
}
