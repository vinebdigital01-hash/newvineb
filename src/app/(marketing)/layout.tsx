import "../original.css";
import MobileBottomNav from "@/components/MobileBottomNav";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingModalProvider } from "@/components/BookingModalContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import ConsentBanner from "@/components/ConsentBanner";
import { AgencyStructuredData } from "@/components/StructuredData";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-[var(--brand-dark)] text-white preloader-complete min-h-screen">
      <AgencyStructuredData />
      <AnalyticsScripts />
      <BookingModalProvider>
        <Header />
        <SmoothScroll>
          <main className="main-wrappers relative content-visible" id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <WhatsAppButton />
        <ConsentBanner />
        <MobileBottomNav />
      </BookingModalProvider>
    </div>
  );
}
