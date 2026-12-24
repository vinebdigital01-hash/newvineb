import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import VideoSection from "@/components/home/VideoSection";
import ServicesSection from "@/components/home/ServicesSection";
import MarqueeSection from "@/components/home/MarqueeSection";

const LedgerlyHero = dynamic(() => import("@/components/home/ledgerly").then((m) => m.LedgerlyHero));
const TrustStrip = dynamic(() => import("@/components/home/ledgerly").then((m) => m.TrustStrip));
const ProductCapabilities = dynamic(() => import("@/components/home/ledgerly").then((m) => m.ProductCapabilities));
const ProvenFrameworkSection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.ProvenFrameworkSection));
const SecuritySection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.SecuritySection));
const GlobalPresenceSection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.GlobalPresenceSection));
const UseCasesSection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.UseCasesSection));
const LedgerlyTestimonials = dynamic(() => import("@/components/home/ledgerly").then((m) => m.LedgerlyTestimonials));
const FAQSection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.FAQSection));
const FinalCTASection = dynamic(() => import("@/components/home/ledgerly").then((m) => m.FinalCTASection));

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10 bg-[var(--brand-dark)]">
        <HeroSection />
        <VideoSection />
        <ServicesSection />
        <MarqueeSection />
      </div>
      
      {/* Ledgerly Sections */}
      <div className="relative z-10">
        <LedgerlyHero />
        <TrustStrip />
      </div>

      <div className="relative z-10">
        <ProductCapabilities />
        <ProvenFrameworkSection />
        <SecuritySection />
        <GlobalPresenceSection />
        <UseCasesSection />
        <LedgerlyTestimonials />
        <FAQSection />
        <FinalCTASection />
      </div>
    </div>
  );
}
