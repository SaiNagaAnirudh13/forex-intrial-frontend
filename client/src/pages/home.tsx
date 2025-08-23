import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import CardCustomizationSection from "@/components/card-customization-section";
import BenefitsSection from "@/components/benefits-section";
import CardOptionsSection from "@/components/card-options-section";
import ProcessSection from "@/components/process-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <CardCustomizationSection />
      <BenefitsSection />
      <CardOptionsSection />
      <ProcessSection />
      <Footer />
    </div>
  );
}
