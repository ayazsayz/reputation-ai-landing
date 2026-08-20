/**
 * RepuAI Landing Page — Home
 * Luminous Depth Design System — Revised
 * Style review applied: asymmetric layouts, stronger brand, data as hero
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import LiveMetricsStrip from "@/components/LiveMetricsStrip";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import FeatureGrid from "@/components/FeatureGrid";
import DashboardShowcase from "@/components/DashboardShowcase";
import AISection from "@/components/AISection";
import ReputationIntelligence from "@/components/ReputationIntelligence";
import IndustrySolutions from "@/components/IndustrySolutions";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <LiveMetricsStrip />
      <ProblemSection />
      <SolutionSection />
      <FeatureGrid />
      <DashboardShowcase />
      <AISection />
      <ReputationIntelligence />
      <IndustrySolutions />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
