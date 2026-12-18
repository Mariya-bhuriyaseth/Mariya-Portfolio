import { ShieldCheck, ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#00E5A8]/15 bg-[#07111F]/90 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5A8]/30 bg-[#101F30] text-[#00E5A8]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="font-['Space_Grotesk'] text-sm font-semibold text-[#EAF2F8]">
              {PORTFOLIO_DATA.profile.name}
            </p>
            <p className="font-mono text-xs text-[#9BAFC2]">
              Cybersecurity Enthusiast · VAPT · Security Research
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-[#9BAFC2]">
          {PORTFOLIO_DATA.navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition-colors hover:text-[#00E5A8]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5A8]/25 bg-[#101F30] px-3.5 py-2 font-mono text-xs text-[#00E5A8] transition-colors hover:border-[#00E5A8]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
}
