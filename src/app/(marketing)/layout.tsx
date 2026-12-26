import MobileBottomNav from "@/components/MobileBottomNav";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookingModalProvider } from "@/components/BookingModalContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import ConsentBanner from "@/components/ConsentBanner";
import WebMcpBridge from "@/components/WebMcpBridge";
import { AgencyStructuredData } from "@/components/StructuredData";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AgencyStructuredData />
      <AnalyticsScripts />
      <WebMcpBridge />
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
    </>
  );
}
