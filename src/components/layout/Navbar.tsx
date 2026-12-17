import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Menu, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { formatGeneralEnquiryMessage } from '../../utils/whatsapp';
import { useWhatsApp } from '../../context/WhatsAppContext';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Collections', path: '/collections' },
  { label: 'Occasions', path: '/occasions' },
  { label: 'Customize a Gift', path: '/customize' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { sendEnquiry } = useWhatsApp();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navShellClasses =
    scrolled || !isHome
      ? 'glass-ivory border-b border-[#D6B46A]/25 shadow-[0_8px_32px_rgba(104,47,67,0.06)] py-3'
      : 'bg-gradient-to-b from-[#FFF8F0]/65 via-[#FFF8F0]/25 to-transparent py-5';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${navShellClasses}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B46A]/60 bg-[#682F43] text-[#EAD39C] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Gift className="h-4.5 w-4.5" />
          </span>
          <div className="leading-none">
            <span className="block font-display text-lg font-semibold tracking-[0.14em] text-[#682F43] sm:text-xl">
              {siteConfig.brand.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#795B52]">
              Gift Boutique &amp; Decor
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-full ${
                  active ? 'text-[#682F43]' : 'text-[#795B52] hover:text-[#682F43]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D6B46A] via-[#C98D83] to-[#D6B46A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop WhatsApp CTA & Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
            className="shimmer-sweep hidden items-center gap-2 rounded-full bg-[#682F43] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF8F0] shadow-md transition hover:bg-[#4B1F2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#EAD39C]" />
            <span>WhatsApp Enquiry</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B46A]/45 bg-[#FFF8F0]/90 text-[#682F43] shadow-sm transition hover:bg-[#F4C7D3]/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D6B46A]/25 bg-[#FFF8F0]/96 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((item, idx) => {
                const active = isActive(item.path);
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                        active
                          ? 'bg-[#F4C7D3]/45 text-[#682F43]'
                          : 'text-[#795B52] hover:bg-[#F8EFE5] hover:text-[#682F43]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="h-2 w-2 rounded-full bg-[#D6B46A]" />}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#E8AEBB]/30">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    sendEnquiry(formatGeneralEnquiryMessage());
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#682F43] px-5 py-3 text-sm font-medium text-[#FFF8F0] shadow-md"
                >
                  <MessageCircle className="h-4 w-4 text-[#EAD39C]" />
                  <span>Enquire on WhatsApp</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
