import Navbar from "@/components/landing page/Navbar";
import HeroSection from "@/components/landing page/HeroSection";
import ProblemSolution from "@/components/landing page/ProblemSolution";
import FeaturesGrid from "@/components/landing page/FeaturesGrid";
import ScreenshotsSection from "@/components/landing page/ScreenshotsSection";
import HowItWorks from "@/components/landing page/HowItWorks";
import PricingSection from "@/components/landing page/PricingSection";
import TestimonialsSection from "@/components/landing page/TestimonialsSection";
import CTASection from "@/components/landing page/CTASection";
import RequestDemoSection from "@/components/landing page/RequestDemoSection";
import Footer from "@/components/landing page/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ProblemSolution />
      <FeaturesGrid />
      <ScreenshotsSection />
      <HowItWorks />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <RequestDemoSection />
      <Footer />
    </div>
  );
};

export default Index;
