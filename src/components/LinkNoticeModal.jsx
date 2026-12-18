import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function LinkNoticeModal({ notice, onClose }) {
  useEffect(() => {
    if (!notice) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [notice, onClose]);

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="link-notice-title"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-card relative w-full max-w-md rounded-2xl p-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notice"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-[#00E5A8]/20 bg-[#0B1726] text-[#9BAFC2] hover:border-[#00E5A8] hover:text-[#EAF2F8]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5A8]/30 bg-[#0B1726] text-[#00E5A8]">
              <Info className="h-5 w-5" />
            </div>

            <h3 id="link-notice-title" className="text-lg font-bold text-[#EAF2F8]">
              {notice.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9BAFC2]">{notice.message}</p>

            <div className="mt-5 flex flex-wrap gap-3 border-t border-[#00E5A8]/15 pt-4">
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5A8] to-[#00D9C0] px-4 py-2 text-xs font-semibold text-[#07111F]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request Link via Email</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] px-4 py-2 text-xs font-semibold text-[#EAF2F8]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
