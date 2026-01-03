import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";


import SectionReveal from "@/components/SectionReveal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background/80 relative">
      <ThreeBackground />
      {/* Subtle dot grid background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: "var(--dot-opacity)",
        }}
      />

      {/* Ambient glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[150px] pointer-events-none z-0"
        style={{ background: "var(--ambient-glow)" }}
      />

      <Header />
      <main className="relative z-10">
        <HeroSection />
        <SectionReveal>
          <ServicesSection />
        </SectionReveal>
        <SectionReveal>
          <PortfolioSection />
        </SectionReveal>
        <SectionReveal>
          <TestimonialsSection />
        </SectionReveal>
        <SectionReveal>
          <CTASection />
        </SectionReveal>
      </main>
      <Footer />
    </div>
  );
};

export default Index;

