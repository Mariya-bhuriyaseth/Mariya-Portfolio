import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Download, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';

export default function Navbar({ onOpenResume }) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#00E5A8]/18 bg-[#07111F]/85 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5A8]/35 bg-[#101F30]/90 text-[#00E5A8] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#00E5A8]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-['Space_Grotesk'] text-sm font-bold tracking-wide text-[#EAF2F8] sm:text-base">
              Mariya<span className="text-[#00E5A8]">.sec</span>
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-[#9BAFC2]">
              VAPT // SECURITY
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#00E5A8]' : 'text-[#9BAFC2] hover:text-[#EAF2F8]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-gradient-to-r from-[#00E5A8] to-[#00D9C0]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {PORTFOLIO_DATA.profile.resumePdfUrl ? (
            <a
              href={PORTFOLIO_DATA.profile.resumePdfUrl}
              download="Mariya_Bhuriyaseth_Resume.pdf"
              onClick={(e) => handleResumeDownload(e, PORTFOLIO_DATA.profile.resumePdfUrl)}
              className="hidden items-center gap-2 rounded-xl border border-[#00E5A8]/35 bg-[#101F30]/90 px-4 py-2 text-xs font-semibold tracking-wide text-[#00E5A8] transition-all hover:border-[#00E5A8] hover:bg-[#00E5A8]/12 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-2 rounded-xl border border-[#00E5A8]/35 bg-[#101F30]/90 px-4 py-2 text-xs font-semibold tracking-wide text-[#00E5A8] transition-all hover:border-[#00E5A8] hover:bg-[#00E5A8]/12 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5A8]/25 bg-[#101F30]/90 text-[#EAF2F8] transition-colors hover:border-[#00E5A8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#00E5A8]/15 bg-[#07111F]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {PORTFOLIO_DATA.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#00E5A8]/25 bg-[#101F30] text-[#00E5A8]'
                        : 'text-[#9BAFC2] hover:bg-[#101F30]/60 hover:text-[#EAF2F8]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A8]" />}
                  </a>
                );
              })}

              {PORTFOLIO_DATA.profile.resumePdfUrl ? (
                <a
                  href={PORTFOLIO_DATA.profile.resumePdfUrl}
                  download="Mariya_Bhuriyaseth_Resume.pdf"
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleResumeDownload(e, PORTFOLIO_DATA.profile.resumePdfUrl);
                  }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/40 bg-[#00E5A8]/12 px-4 py-3 text-sm font-semibold text-[#00E5A8]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/40 bg-[#00E5A8]/12 px-4 py-3 text-sm font-semibold text-[#00E5A8]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download / View Resume</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
