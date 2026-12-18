import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Award, Trophy, Calendar, Building2, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

export default function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState(null);

  const certificateItems = PORTFOLIO_DATA.certifications.filter((item) => item.certificateImage);
  const compactAchievements = PORTFOLIO_DATA.certifications.filter((item) => !item.certificateImage);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Certifications & Achievements"
          title="Verified Credentials & Hackathon Recognition"
          description="Completed training programs, cybersecurity certifications, and competitive community achievements."
        />

        {/* Symmetrical 2-column grid for certificate cards with full uncropped previews */}
        <div className="grid gap-6 md:grid-cols-2">
          {certificateItems.map((item, idx) => {
            const isAchievement =
              item.category === 'Achievement' || item.category === 'Community & Leadership';
            const Icon = isAchievement ? Trophy : Award;

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="cyber-card group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    aria-label={`View full ${item.title} certificate`}
                    className="mb-4 flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#00E5A8]/25 bg-[#07111F] p-2 transition-colors hover:border-[#00E5A8]/60"
                  >
                    <img
                      src={item.certificateImage}
                      alt={`${item.title} certificate`}
                      loading="lazy"
                      className="h-56 w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015] sm:h-64"
                    />
                  </button>

                  {/* Category & Date */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00E5A8]/25 bg-[#0B1726] px-2.5 py-1 font-mono text-[11px] text-[#00E5A8]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9BAFC2]">
                      <Calendar className="h-3 w-3 text-[#00D9C0]" />
                      {item.date}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <h3 className="text-lg font-semibold text-[#EAF2F8] transition-colors group-hover:text-[#00E5A8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 flex items-start gap-2 text-xs font-medium text-[#00D9C0]">
                    <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{item.issuer}</span>
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9BAFC2]">{item.summary}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact layout for leadership / non-certificate items */}
        {compactAchievements.length > 0 && (
          <div className="mt-6 space-y-4">
            {compactAchievements.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="cyber-card group flex flex-col gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00E5A8]/25 bg-[#0B1726] px-2.5 py-0.5 font-mono text-[11px] text-[#00E5A8]">
                      <Trophy className="h-3.5 w-3.5" />
                      <span>{item.category}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9BAFC2]">
                      <Calendar className="h-3 w-3 text-[#00D9C0]" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#EAF2F8] transition-colors group-hover:text-[#00E5A8] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9BAFC2]">{item.summary}</p>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00D9C0]/20 bg-[#0B1726] px-3 py-1.5 text-xs font-medium text-[#00D9C0]">
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.issuer}</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Full-size Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-lightbox-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-card relative w-full max-w-4xl rounded-2xl p-4 sm:p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <h3 id="cert-lightbox-title" className="text-base font-bold text-[#EAF2F8] sm:text-lg">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-[#00D9C0]">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {selectedCert.credentialType === 'pdf' && selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5A8]/30 bg-[#0B1726] px-3 py-2 text-xs font-semibold text-[#00E5A8] hover:border-[#00E5A8]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Open PDF</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate image"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00E5A8]/20 bg-[#0B1726] text-[#9BAFC2] hover:border-[#00E5A8] hover:text-[#EAF2F8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#00E5A8]/20 bg-[#07111F] p-2">
                <img
                  src={selectedCert.certificateImage}
                  alt={`${selectedCert.title} certificate`}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
