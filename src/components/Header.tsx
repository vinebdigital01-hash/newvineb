"use client";
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useBookingModal } from '@/components/BookingModalContext';

export default function Header() {
  const { openBooking } = useBookingModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const isMenuOpenRef = useRef(false);

  useEffect(() => {
    isMenuOpenRef.current = isMobileMenuOpen;
  }, [isMobileMenuOpen]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollYRef.current;

        if (delta > 6 && currentScrollY > 60 && !isMenuOpenRef.current) {
          setIsVisible(false);
        } else if (delta < -6 || currentScrollY <= 50) {
          setIsVisible(true);
        }

        lastScrollYRef.current = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
<header className={`site-header fixed top-0 w-full z-[99999] left-0 right-0 transition-transform duration-500 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-[150%]'}`}>
  <div className="container mx-auto px-[16px] md:px-0 transition-all duration-300 text-center pt-[16px] md:pt-[28px]">
    <div className="header-inner-wrappers bg-[#0B0F1A]/90 border border-white/12 text-slate-300 inline-flex items-center lg:justify-between w-full max-w-[380px] sm:max-w-[460px] lg:w-auto lg:max-w-none rounded-full p-[10px] px-4 lg:pl-[24px] lg:pr-[10px] relative z-[3] backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
      <div className="hidden lg:flex items-center justify-between gap-[40px] xl:gap-[80px]">
        
        {/* Logo */}
        <div className="header-logo flex-shrink-0">
          <Link aria-label="Vine B Digital Home" href="/" className="flex items-center gap-2.5 group">
            <Image src="/vineb-logo.webp" alt="Vine B Digital" width={72} height={40} priority className="h-9 w-auto drop-shadow-[0_0_12px_rgba(34,211,238,0.28)] group-hover:scale-105 transition-transform duration-300" />
          </Link>
        </div>
        
        {/* Menu Items */}
        <div className="header-menu">
          <nav className="component primary-navigation flex" role="navigation" aria-label="Main Menu menu">
            <ul className="main-navigation flex items-center gap-[16px] xl:gap-[32px]">
              <li className="nav-item"><Link className="inline-block px-[8px] text-[16px] font-medium text-slate-300 hover:text-[#22D3EE] transition-colors" href="/our-services">Services</Link></li>
              <li className="nav-item"><Link className="inline-block px-[8px] text-[16px] font-medium text-slate-300 hover:text-[#22D3EE] transition-colors" href="/projects">Work</Link></li>
              <li className="nav-item"><Link className="inline-block px-[8px] text-[16px] font-medium text-slate-300 hover:text-[#22D3EE] transition-colors" href="/about-us">About Us</Link></li>
              <li className="nav-item"><Link className="inline-block px-[8px] text-[16px] font-medium text-slate-300 hover:text-[#22D3EE] transition-colors" href="/blog">Blog</Link></li>
            </ul>
          </nav>
        </div>
        
        {/* Button */}
        <div className="header-button flex-shrink-0">
          <button
            type="button"
            onClick={() => openBooking({ source: 'header_get_started' })}
            className="bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#06B6D4] text-white font-semibold text-[15px] px-[26px] py-[12px] rounded-full hover:scale-[1.03] transition-all duration-300 shadow-[0_8px_24px_rgba(37,99,235,0.35)] border border-white/15 cursor-pointer"
            aria-label="Book Strategy Call"
          >
            Get Started
          </button>
        </div>

      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden flex items-center justify-between w-full px-2">
        <button 
          type="button" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="mobile-menu-toggle p-2 hover:bg-white/10 text-white rounded-full transition-colors" 
          aria-label="Toggle navigation" 
          aria-controls="primary-navigation" 
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          )}
        </button>
        <div className="header-logo">
          <Link aria-label="Vine B Digital Home" href="/" className="flex items-center gap-2">
            <Image src="/vineb-logo.webp" alt="Vine B Digital" width={58} height={32} priority className="h-8 w-auto drop-shadow-[0_0_10px_rgba(34,211,238,0.28)]" />
          </Link>
        </div>
        <Link className="p-2 hover:bg-white/10 text-white rounded-full transition-colors" aria-label="Contact us" href="/contact-us">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </Link>
      </div>
    </div>
    
    {/* Mobile Dropdown Menu */}
    {isMobileMenuOpen && (
      <div className="lg:hidden bg-[#0B0F1A]/95 border border-white/12 rounded-3xl mt-4 p-6 text-left shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-4 fade-in duration-300">
        <ul className="flex flex-col gap-6">
          <li><Link href="/our-services" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-lg font-medium block hover:text-[#22D3EE] transition-colors">Services</Link></li>
          <li><Link href="/projects" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-lg font-medium block hover:text-[#22D3EE] transition-colors">Work</Link></li>
          <li><Link href="/about-us" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-lg font-medium block hover:text-[#22D3EE] transition-colors">About Us</Link></li>
          <li><Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-lg font-medium block hover:text-[#22D3EE] transition-colors">Blog</Link></li>
        </ul>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              openBooking({ source: 'mobile_menu_get_started' });
            }}
            className="w-full block text-center bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white font-semibold text-[16px] px-[28px] py-[14px] rounded-full hover:brightness-110 transition-all duration-300 cursor-pointer shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
          >
            Book Strategy Call
          </button>
        </div>
      </div>
    )}
  </div>
</header>
    </>
  );
}
