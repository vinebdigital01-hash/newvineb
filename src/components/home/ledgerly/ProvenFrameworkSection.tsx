'use client';

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, ArrowRight, Wifi, TrendingUp, Layers } from 'lucide-react';

type Tab = 'Strategize' | 'Build' | 'Scale';

const tabs: Tab[] = ['Strategize', 'Build', 'Scale'];

const tabContent = {
  Strategize: {
    headline: 'Audit, architect, and align.',
    copy: 'We tear down your current funnels, analyze your NCR market positioning, and map out a high-converting web architecture and ad strategy before a single line of code is written.',
    cta: 'Book Strategy Audit',
  },
  Build: {
    headline: 'Engineered for speed and sales.',
    copy: 'Our team builds high-speed business websites, Shopify online stores, and integrated lead-capture CRMs. Clean custom development built to rank on Google and convert visitors.',
    cta: 'Explore Services & Pricing',
  },
  Scale: {
    headline: 'Turn on the traffic engine.',
    copy: 'With the foundation built, we launch targeted Meta Ads, Google Search, and Google Maps Local SEO across Ghaziabad, Noida, Gurugram, and pan-India.',
    cta: 'See Scaling Systems',
  },
};

export default function ProvenFrameworkSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Strategize');
  const [inView, setInView] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      });
    }, { threshold: 0.35 });

    if (phoneStageRef.current) {
      observer.observe(phoneStageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (tab: Tab) => {
    if (tab !== activeTab) {
      setActiveTab(tab);
      setBounceKey(prev => prev + 1); // Trigger bounce animation
    }
  };

  const handlePhoneClick = () => {
    if (isSpinning) return;
    setTilt({ rx: 0, ry: 0 });
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 1200);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isReduced || isSpinning || !phoneStageRef.current) return;
    const rect = phoneStageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 10).toFixed(2)), ry: Number((x * 12).toFixed(2)) });
  };

  const handleStageMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const isReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  return (
    <section className="bg-[#F8FAFC] py-10 md:py-16 overflow-hidden border-b border-slate-200/70" ref={sectionRef}>
      
      {/* Realistic 3D Titanium Chassis & Optical Glass Lighting */}
      <style dangerouslySetInnerHTML={{__html: `
        .phone-stage { perspective: 1700px; display: flex; justify-content: center; align-items: center; }
        .phone-wrap {
          transform-style: preserve-3d;
          transform: translateY(-660px) rotateY(180deg) rotateX(-10deg) rotateZ(-8deg) scale(.9);
          cursor: pointer;
        }
        .phone-wrap.reduced { transform: none !important; animation: none !important; }
        .phone-wrap.drop-anim { animation: dropFlip 1.55s cubic-bezier(.2,.65,.3,1) forwards; }
        
        @keyframes dropFlip {
          0%   { transform: translateY(-660px) rotateY(180deg) rotateX(-10deg) rotateZ(-8deg) scale(.9); }
          40%  { transform: translateY(-170px) rotateY(480deg) rotateX(6deg)   rotateZ(4deg)  scale(.96); }
          65%  { transform: translateY(42px)   rotateY(650deg) rotateX(-3deg)  rotateZ(-2deg) scale(1.02); }
          82%  { transform: translateY(-12px)  rotateY(705deg) rotateX(1.5deg) rotateZ(1deg)  scale(1); }
          100% { transform: translateY(0)      rotateY(720deg) rotateX(0deg)   rotateZ(0deg)  scale(1); }
        }

        .phone-wrap.bounce { animation: bounce 0.5s cubic-bezier(.34,1.56,.64,1) forwards; }
        @keyframes bounce {
          0% { transform: scale(1) translateY(0) rotate(0); }
          35% { transform: scale(1.018) translateY(-5px) rotate(-.6deg); }
          100% { transform: scale(1) translateY(0) rotate(0); }
        }

        .phone-wrap.spin-anim { animation: spinRound 1.2s cubic-bezier(.2,.8,.3,1) forwards; }
        @keyframes spinRound {
          0% { transform: scale(1) rotateY(0deg) rotateX(0deg); }
          50% { transform: scale(0.85) rotateY(180deg) rotateX(15deg); }
          100% { transform: scale(1) rotateY(360deg) rotateX(0deg); }
        }

        .titanium-chassis {
          background: linear-gradient(
            135deg,
            #8d9098 0%,
            #35373d 14%,
            #1e1f24 34%,
            #4b4e57 52%,
            #1c1d22 72%,
            #575a63 88%,
            #90939b 100%
          );
          box-shadow:
            0 44px 72px -20px rgba(6, 8, 15, 0.44),
            0 18px 34px -12px rgba(6, 8, 15, 0.28),
            inset 0 0 0 1px rgba(255, 255, 255, 0.36),
            inset 0 0 3px 1px rgba(0, 0, 0, 0.65);
        }

        .titanium-btn-left {
          background: linear-gradient(90deg, #5c5f67 0%, #999ca4 45%, #2e3036 100%);
          box-shadow: -1px 0 2px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.45);
        }

        .titanium-btn-right {
          background: linear-gradient(270deg, #5c5f67 0%, #999ca4 45%, #2e3036 100%);
          box-shadow: 1px 0 2px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.45);
        }

        .phone-back-glass {
          background: linear-gradient(155deg,#2b2c30 0%,#1a1b1f 52%,#0e0f12 100%);
          box-shadow: inset 0 0 0 2px rgba(255,255,255,.12), 0 34px 60px -18px rgba(0,0,0,.45);
        }
        .phone-back-glass::after {
          content: ''; position: absolute; inset: 0; border-radius: 56px;
          background: linear-gradient(115deg, rgba(255,255,255,.11) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,0) 72%, rgba(255,255,255,.05) 100%);
          pointer-events: none;
        }

        .camera-module {
          background: linear-gradient(155deg,#28292e,#141518);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), 0 8px 18px rgba(0,0,0,.5);
        }
        
        .cam-lens {
          background: radial-gradient(circle at 38% 34%, #2d3e52 0%, #090c12 58%, #030406 100%);
          box-shadow: 0 0 0 2px #4c4f57, inset 0 0 0 4px #06070a, inset 0 0 12px rgba(100,170,255,.16);
        }
        .cam-lens::after {
          content: ''; position: absolute; inset: 24%; border-radius: 50%;
          background: radial-gradient(circle at 38% 32%, rgba(56,189,248,.48) 0%, rgba(37,99,235,.22) 38%, transparent 68%);
        }
        
        .flash-led { box-shadow: inset 0 0 0 2px #9a9b9f, 0 0 6px rgba(255,250,220,.18); }
        
        .back-brand {
          background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.18), transparent 65%);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,.12);
        }

        .screen-glass::after {
          content: ''; position: absolute; inset: 0; border-radius: 44px;
          background:
            linear-gradient(122deg, rgba(255,255,255,.11) 0%, rgba(255,255,255,.025) 18%, rgba(255,255,255,0) 36%, rgba(255,255,255,0) 76%, rgba(255,255,255,.05) 100%);
          pointer-events: none; z-index: 9;
        }

        .screen-flash { animation: flash .5s ease-out 1.05s forwards; }
        @keyframes flash { 0% { opacity: .95; } 100% { opacity: 0; } }
      `}} />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        
        {/* Header & Tabs */}
        <div className="flex flex-col items-center mb-10 lg:mb-14 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#0b0b0d] tracking-tight leading-[1.12] mb-6">
            Our proven framework <br className="hidden md:block"/> for explosive growth.
          </h2>
          
          <div className="relative inline-flex bg-[rgba(10,10,12,.06)] p-1.5 rounded-full backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`relative px-5 py-2 text-[14px] font-semibold transition-colors outline-none rounded-full z-10 ${
                  activeTab === tab ? 'text-[#0b0b0d]' : 'text-[#6b6d74] hover:text-[#0b0b0d]'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="frameworkTabIndicator"
                    className="absolute inset-0 bg-white rounded-full shadow-[0_2px_10px_rgba(0,0,0,.12),0_0_0_1px_rgba(0,0,0,.03)]"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    style={{ zIndex: -1 }}
                  />
                )}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center justify-center max-w-5xl mx-auto">
          
          {/* Left Column: Real iPhone 16 Pro 3D Hardware Mockup
               Strategy: outer box is exactly 222×480px (=296×640 × 0.75) which controls layout space.
               Phone inside is position:absolute + scale(0.75) from top-left so it fills that box visually. */}
          <div
            className="shrink-0 relative"
            ref={phoneStageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            style={{ width: '222px', height: '480px' }}
          >
            {/* Soft Studio Ground Contact Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-[176px] h-[20px] rounded-full bg-black/30 blur-md"
            />

            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                transformOrigin: 'top left',
                transform: 'scale(0.75)',
              }}
            >
              <div
                style={{
                  perspective: '1600px',
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  id="phoneWrap"
                  key={isSpinning ? 'spin' : bounceKey}
                  className={`relative w-[296px] h-[640px] phone-wrap ${
                    inView && !isReduced
                      ? isSpinning
                        ? 'spin-anim'
                        : bounceKey > 0
                        ? 'bounce'
                        : 'drop-anim'
                      : isReduced
                      ? 'reduced'
                      : ''
                  }`}
                  onClick={handlePhoneClick}
                  title="Click to spin 360°"
                >
                  {/* Sculpted Metallic Titanium Hardware Buttons */}
                  {/* Left Rail: Action Button + Volume Up + Volume Down */}
                  <div className="titanium-btn-left absolute left-[-3.5px] top-[106px] w-[3.5px] h-[20px] rounded-l-[3px] z-30" />
                  <div className="titanium-btn-left absolute left-[-3.5px] top-[142px] w-[3.5px] h-[44px] rounded-l-[3px] z-30" />
                  <div className="titanium-btn-left absolute left-[-3.5px] top-[196px] w-[3.5px] h-[44px] rounded-l-[3px] z-30" />

                  {/* Right Rail: Power Button + Camera Control */}
                  <div className="titanium-btn-right absolute right-[-3.5px] top-[168px] w-[3.5px] h-[64px] rounded-r-[3px] z-30" />
                  <div className="absolute right-[-2.5px] bottom-[174px] w-[2.5px] h-[42px] rounded-r-[2px] bg-[#2a2c32] border-y border-white/15 z-30" />

                  {/* Subtle Titanium Antenna Band Seams */}
                  <div className="absolute left-[0px] top-[64px] w-[3.5px] h-[4px] bg-[#16171a] z-30 opacity-80" />
                  <div className="absolute right-[0px] top-[64px] w-[3.5px] h-[4px] bg-[#16171a] z-30 opacity-80" />
                  <div className="absolute left-[0px] bottom-[64px] w-[3.5px] h-[4px] bg-[#16171a] z-30 opacity-80" />
                  <div className="absolute right-[0px] bottom-[64px] w-[3.5px] h-[4px] bg-[#16171a] z-30 opacity-80" />

                  {/* Back of Phone */}
                  <div
                    className="absolute inset-0 rounded-[56px] phone-back-glass flex justify-center backface-hidden"
                    style={{ transform: 'translateZ(-1px) rotateY(180deg)' }}
                  >
                    {/* Triple Pro Camera Plateau */}
                    <div className="absolute top-[22px] left-[22px] w-[118px] h-[124px] rounded-[30px] camera-module flex flex-wrap justify-between p-3">
                      <div className="w-[42px] h-[42px] rounded-full cam-lens relative" />
                      <div className="w-[42px] h-[42px] rounded-full cam-lens relative" />
                      <div className="w-[42px] h-[42px] rounded-full cam-lens relative" />
                      <div className="w-[16px] h-[16px] rounded-full flash-led absolute right-[32px] top-[52px] bg-gradient-to-br from-[#f8f9fa] to-[#d2d3d7]" />
                      <div className="w-[10px] h-[10px] rounded-full absolute right-[35px] bottom-[28px] bg-[#050505] shadow-[inset_0_0_2px_rgba(255,255,255,.15)]" />
                    </div>

                    {/* Subtle Matte Emblem */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34px] h-[40px] back-brand rounded-full" />
                  </div>

                  {/* Phone Front: Titanium Chassis -> Uniform Black Glass Bezel -> OLED Display */}
                  <div
                    className="titanium-chassis absolute inset-0 rounded-[56px] p-[3.5px] backface-hidden"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="relative w-full h-full rounded-[52.5px] bg-[#040507] p-[8.5px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                      {/* Top Micro Earpiece Speaker Slit */}
                      <div className="absolute top-[3.5px] left-1/2 -translate-x-1/2 w-[44px] h-[2.5px] rounded-full bg-[#191b22] shadow-[inset_0_1px_1px_rgba(0,0,0,0.95)] z-20" />

                      {/* OLED Screen Display */}
                      <div className="screen-glass relative w-full h-full bg-[#06080E] rounded-[44px] overflow-hidden shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
                        {/* Subtle OLED Ambient Wallpaper Aura */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-0"
                          style={{
                            background:
                              'radial-gradient(ellipse 95% 55% at 50% -5%, rgba(37,99,235,0.28) 0%, rgba(6,182,212,0.11) 46%, transparent 76%), radial-gradient(circle at 80% 95%, rgba(34,211,238,0.08) 0%, transparent 55%)',
                          }}
                        />

                        {/* Screen Flash Sequence */}
                        {inView && !isReduced && (
                          <div className="screen-flash absolute inset-0 bg-white z-[7] pointer-events-none" />
                        )}

                        {/* Dynamic Island with TrueDepth Sensor & Sapphire Camera Lens */}
                        <motion.div
                          initial={isReduced ? { opacity: 1 } : { opacity: 0 }}
                          animate={inView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: isReduced ? 0 : 1.25, duration: 0.5 }}
                          className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[90px] h-[25px] bg-black rounded-full border border-white/[0.08] shadow-[inset_0_1px_2px_rgba(255,255,255,0.07)] z-[6] flex items-center justify-between px-3"
                        >
                          <div className="w-[10px] h-[10px] rounded-full bg-[#07090d]" />
                          <div className="w-[10px] h-[10px] rounded-full bg-[#0c1424] shadow-[inset_0_0_0_1.5px_#1e293b] relative flex items-center justify-center">
                            <div className="w-[4px] h-[4px] rounded-full bg-[#22D3EE]/55" />
                          </div>
                        </motion.div>

                        {/* Authentic iOS Status Bar */}
                        <motion.div
                          initial={isReduced ? { opacity: 1 } : { opacity: 0 }}
                          animate={inView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ delay: isReduced ? 0 : 1.35, duration: 0.5 }}
                          className="absolute top-[11px] left-0 right-0 z-[6] flex justify-between items-center px-[22px] h-[23px] text-white text-[12px] font-semibold tracking-[-0.02em]"
                        >
                          <span>9:41</span>
                          <span className="flex items-center gap-[5px]">
                            {/* Authentic Stepped Cellular Bars */}
                            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                              <rect x="0.5" y="7" width="2" height="3" rx="0.7" fill="currentColor" />
                              <rect x="4" y="5" width="2" height="5" rx="0.7" fill="currentColor" />
                              <rect x="7.5" y="2.8" width="2" height="7.2" rx="0.7" fill="currentColor" />
                              <rect x="11" y="0.5" width="2" height="9.5" rx="0.7" fill="currentColor" />
                            </svg>
                            <Wifi className="w-[13px] h-[13px] text-white" strokeWidth={2.3} />
                            {/* Authentic Filled iOS Battery */}
                            <svg width="21" height="10" viewBox="0 0 21 10" fill="none" aria-hidden="true">
                              <rect x="0.6" y="0.6" width="17.2" height="8.8" rx="2.4" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                              <rect x="2" y="2" width="14.4" height="6" rx="1.4" fill="white" />
                              <path d="M19.2 3.3C19.9 3.6 20.3 4.2 20.3 5C20.3 5.8 19.9 6.4 19.2 6.7V3.3Z" fill="rgba(255,255,255,0.55)" />
                            </svg>
                          </span>
                        </motion.div>

                        {/* App Content Area */}
                        <div className="relative w-full h-full pt-[48px] px-4 pb-[24px] z-[5] flex flex-col">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeTab}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, transition: { duration: 0.2 } }}
                              transition={{
                                duration: 0.4,
                                ease: 'easeOut',
                                delay: inView && !isReduced && activeTab === 'Strategize' ? 1.4 : 0,
                              }}
                              className="w-full h-full flex flex-col justify-between"
                            >
                              {activeTab === 'Strategize' && (
                                <AuditScreen inView={inView} isReduced={isReduced} />
                              )}
                              {activeTab === 'Build' && <PerformanceScreen />}
                              {activeTab === 'Scale' && (
                                <LiveScreen
                                  onOpenDashboard={() => {
                                    const el = document.getElementById('command-center');
                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                  }}
                                />
                              )}
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        {/* Authentic iOS Home Indicator */}
                        <div className="pointer-events-none absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[96px] h-[4px] rounded-full bg-white/75 z-[8]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy */}
          <div className="flex-1 flex flex-col justify-center min-h-[210px] px-2 sm:px-4 lg:px-0 lg:pl-8 text-center lg:text-left pb-6 lg:pb-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <h3 className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-[#0b0b0d] mb-[12px] lg:mb-[16px] tracking-[-0.02em] font-tight">
                  {tabContent[activeTab].headline}
                </h3>
                <p className="text-[15px] sm:text-[17px] text-[#6b6d74] leading-[1.7] mb-[24px] lg:mb-[28px] max-w-[460px] mx-auto lg:mx-0">
                  {tabContent[activeTab].copy}
                </p>
                {activeTab === 'Strategize' ? (
                  <Link
                    href="/start/website-development"
                    className="inline-flex items-center justify-center lg:justify-start text-[#0b0b0d] font-semibold text-[15px] group outline-none focus-visible:ring-2 focus-visible:ring-[#0b0b0d] rounded-sm"
                  >
                    {tabContent[activeTab].cta}
                    <ArrowRight className="w-4 h-4 ml-[7px] transform transition-transform group-hover:translate-x-[3px]" />
                  </Link>
                ) : (
                  <Link
                    href="/our-services"
                    className="inline-flex items-center justify-center lg:justify-start text-[#0b0b0d] font-semibold text-[15px] group outline-none focus-visible:ring-2 focus-visible:ring-[#0b0b0d] rounded-sm"
                  >
                    {tabContent[activeTab].cta}
                    <ArrowRight className="w-4 h-4 ml-[7px] transform transition-transform group-hover:translate-x-[3px]" />
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}

// Sub-components for screen content

function AuditScreen({ inView, isReduced }: { inView: boolean, isReduced: boolean }) {
  const items = [
    { title: 'Funnel audit - checkout flow', subtitle: '14 screens mapped · exported to Figma', status: 'done' },
    { title: 'Competitor positioning report', subtitle: '6 competitors benchmarked', status: 'done' },
    { title: 'Ad + sitemap architecture', subtitle: 'Meta, Google & SEO structure', status: 'review' },
  ];

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[10px] text-[#22D3EE] font-semibold tracking-[0.04em] uppercase">VINE B / AUDIT · DELHI NCR</span>
            <span className="text-[16px] text-[#f2f2f3] font-bold tracking-[-0.01em]">Discovery workspace</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[9px] font-semibold text-[#22D3EE]">
            Sprint 01
          </span>
        </div>

        <div className="space-y-[8px]">
          {items.map((item, i) => (
            <motion.div
              initial={isReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isReduced ? 0 : (inView ? 1.5 + (i * 0.07) : i * 0.07), duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              key={i}
              className="bg-white/[0.04] backdrop-blur-sm p-[10px_11px] rounded-[14px] border border-white/[0.08] flex items-center gap-[10px]"
            >
              <div className="w-[29px] h-[29px] rounded-[9px] bg-[#1a1f2e] border border-white/[0.06] flex items-center justify-center shrink-0">
                <Target className="w-3.5 h-3.5 text-[#38BDF8]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-[#f1f5f9] tracking-[-0.01em] whitespace-nowrap overflow-hidden text-ellipsis">{item.title}</p>
                <p className="text-[10px] text-slate-400 mt-[2px] whitespace-nowrap overflow-hidden text-ellipsis">{item.subtitle}</p>
              </div>
              <div className="flex items-center gap-[5px] shrink-0">
                <div className={`w-[6.5px] h-[6.5px] rounded-full ${item.status === 'done' ? 'bg-[#06B6D4] shadow-[0_0_0_3px_rgba(6,182,212,.22)]' : 'bg-[#2563EB] shadow-[0_0_0_3px_rgba(37,99,235,.22)]'}`} />
                <span className="text-[9.5px] text-slate-300 font-semibold">{item.status === 'done' ? 'Done' : 'Review'}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Growth Blueprint Preview (fills lower iOS screen cleanly) */}
      <div className="space-y-2.5 pt-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[14px] p-2.5">
            <div className="flex items-center justify-between text-[9.5px] text-slate-400 font-medium mb-1">
              <span>Est. Lift</span>
              <TrendingUp className="w-3 h-3 text-[#22D3EE]" />
            </div>
            <div className="text-[16px] font-bold text-white tracking-tight">+2.8x CVR</div>
            <div className="text-[9px] text-[#22D3EE] font-medium mt-0.5">NCR Baseline</div>
          </div>

          <div className="bg-white/[0.04] border border-white/[0.08] rounded-[14px] p-2.5">
            <div className="flex items-center justify-between text-[9.5px] text-slate-400 font-medium mb-1">
              <span>Mapped Scope</span>
              <Layers className="w-3 h-3 text-[#38BDF8]" />
            </div>
            <div className="text-[16px] font-bold text-white tracking-tight">18 Pages</div>
            <div className="text-[9px] text-slate-400 font-medium mt-0.5">UI + SEO Graph</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#2563EB]/20 via-[#0891B2]/15 to-white/[0.03] border border-[#22D3EE]/25 rounded-[14px] p-3">
          <div className="flex items-center justify-between text-[10px] mb-1.5">
            <span className="text-white font-semibold">Blueprint Readiness</span>
            <span className="text-[#22D3EE] font-bold">88%</span>
          </div>
          <div className="w-full h-[5px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: inView && !isReduced ? 1.65 : 0.2 }}
              className="h-full w-[88%] origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
            />
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-400 mt-1.5">
            <span>Architecture locked for Phase 02</span>
            <span className="text-slate-200 font-semibold">Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PerformanceScreen() {
  const bars = [96, 94, 99, 89, 99, 95, 92];
  const labels = ['Home', 'PDP', 'Check', 'Blog', 'Land', 'Cart', 'Acct'];

  return (
    <>
      <div className="flex flex-col gap-[2px] mb-4">
        <span className="text-[10.5px] text-[#8b8c92] font-semibold tracking-[0.02em]">VINE / PERFORMANCE</span>
        <span className="text-[16px] text-[#f2f2f3] font-bold tracking-[-0.01em]">Lighthouse scores</span>
      </div>

      <div className="bg-[#141417] border border-[#1f1f23] rounded-[16px] p-[16px_14px_14px] mb-[12px]">
        <div className="flex justify-between items-end h-[150px] px-[2px]">
          {bars.map((score, i) => (
            <div key={i} className="flex flex-col items-center gap-[5px] w-[13%]">
              <span className="text-[9px] text-[#8b8c92] font-bold">{score}</span>
              <div className="h-[104px] w-full flex items-end justify-center">
                <motion.div 
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 + (i * 0.06) }}
                  className="w-[18px] rounded-[5px_5px_2px_2px] bg-gradient-to-b from-[#22D3EE] to-[#2563EB] shadow-[inset_0_0_0_1px_rgba(255,255,255,.1)] origin-bottom"
                  style={{ height: `${score}%` }}
                />
              </div>
              <span className="text-[8.5px] text-[#6a6b70]">{labels[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between bg-[#111114] border border-[#1f1f23] rounded-[16px] p-[14px_16px]">
        <div>
          <div className="text-[10.5px] text-[#8b8c92] font-semibold mb-[4px]">Page speed score</div>
          <div className="text-[20px] text-white font-bold tracking-[-0.02em]">99 / 100</div>
        </div>
        <div className="text-[12px] text-[#22D3EE] font-bold bg-[#22D3EE]/15 px-[9px] py-[5px] rounded-[8px]">
          +42% faster
        </div>
      </div>
    </>
  );
}

function LiveScreen({ onOpenDashboard }: { onOpenDashboard: () => void }) {
  return (
    <>
      <div className="flex flex-col gap-[2px] mb-4">
        <span className="text-[10.5px] text-[#8b8c92] font-semibold tracking-[0.02em]">VINE B / CAMPAIGNS</span>
        <span className="text-[16px] text-[#f2f2f3] font-bold tracking-[-0.01em]">Live performance</span>
      </div>

      <div className="bg-gradient-to-b from-[#2563EB]/25 to-[#06B6D4]/10 border border-[#22D3EE]/35 rounded-[16px] p-[16px] mb-[12px]">
        <div className="flex items-center gap-[6px] text-[11px] font-bold text-[#22D3EE] mb-[10px] uppercase tracking-[0.03em]">
          <motion.span 
            animate={{ opacity: [1, 0.4, 1], scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-[6px] h-[6px] rounded-full bg-[#22D3EE]" 
          /> 
          Live campaign status
        </div>
        <p className="text-[15.5px] font-bold text-white tracking-[-0.01em] mb-[6px]">ROAS is up 3.4x this week</p>
        <p className="text-[11.5px] text-slate-300 leading-[1.4] mb-[12px]">Ad spend efficiency has improved since the new landing page deployment.</p>
        <button
          type="button"
          onClick={onOpenDashboard}
          className="inline-flex items-center gap-[6px] bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-[12px] font-bold px-[14px] py-[9px] rounded-[10px] cursor-pointer hover:brightness-110 transition"
        >
          View command center
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="flex gap-[10px]">
        <div className="flex-1 bg-[#141417] border border-[#1f1f23] rounded-[14px] p-[11px_12px]">
          <div className="text-[9.5px] text-[#8b8c92] font-semibold mb-[5px]">Ad spend</div>
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold text-white">₹1,24,800</span>
            <span className="text-[10px] text-[#22D3EE] font-bold">↑18%</span>
          </div>
          <svg className="mt-[6px] w-full" height="20" viewBox="0 0 100 20" preserveAspectRatio="none">
            <polyline points="0,16 15,14 30,15 45,9 60,10 75,5 100,3" fill="none" stroke="#22D3EE" strokeWidth="2"/>
          </svg>
        </div>
        
        <div className="flex-1 bg-[#141417] border border-[#1f1f23] rounded-[14px] p-[11px_12px]">
          <div className="text-[9.5px] text-[#8b8c92] font-semibold mb-[5px]">Conversions</div>
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold text-white">842</span>
            <span className="text-[10px] text-[#22D3EE] font-bold">↑24%</span>
          </div>
          <svg className="mt-[6px] w-full" height="20" viewBox="0 0 100 20" preserveAspectRatio="none">
            <polyline points="0,17 15,13 30,14 45,8 60,9 75,4 100,2" fill="none" stroke="#38BDF8" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </>
  );
}

