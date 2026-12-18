import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { handleResumeDownload } from '../utils/downloadResume';

export default function ResumeModal({ isOpen, onClose }) {
  const { profile, education, experience, projects, certifications, skillCategories } =
    PORTFOLIO_DATA;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111F]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-card relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#00E5A8]/20 bg-[#0B1726] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#00E5A8]" />
                <span
                  id="resume-modal-title"
                  className="font-['Space_Grotesk'] text-base font-bold text-[#EAF2F8]"
                >
                  Verified Resume Summary
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {profile.resumePdfUrl ? (
                  <a
                    href={profile.resumePdfUrl}
                    download="Mariya_Bhuriyaseth_Resume.pdf"
                    onClick={(e) => handleResumeDownload(e, profile.resumePdfUrl)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00E5A8] to-[#00D9C0] px-3.5 py-2 text-xs font-semibold text-[#07111F]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00E5A8] to-[#00D9C0] px-3.5 py-2 text-xs font-semibold text-[#07111F]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save as PDF</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5A8]/25 bg-[#101F30] text-[#9BAFC2] hover:border-[#00E5A8] hover:text-[#EAF2F8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Resume Content */}
            <div className="space-y-6 overflow-y-auto p-6 text-sm sm:p-8">
              <div className="border-b border-[#00E5A8]/15 pb-5">
                <h3 className="text-2xl font-bold text-[#EAF2F8]">{profile.name}</h3>
                <p className="mt-1 font-mono text-xs text-[#00E5A8]">{profile.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#9BAFC2]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#00D9C0]" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#00D9C0]" />
                    {profile.email}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#00D9C0] uppercase">
                  Education
                </h4>
                <div className="mt-2 space-y-2">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3.5"
                    >
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#EAF2F8]">
                        <span>{edu.degree}</span>
                        <span className="font-mono text-xs text-[#00E5A8]">{edu.period}</span>
                      </div>
                      <p className="text-xs text-[#9BAFC2]">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs text-[#EAF2F8]/90">
                        {edu.metrics.map((m) => `${m.label}: ${m.value}`).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#00D9C0] uppercase">
                  Experience &amp; Training
                </h4>
                <div className="mt-2 space-y-2">
                  {experience.slice(0, 4).map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3.5"
                    >
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-[#EAF2F8]">
                        <span>
                          {exp.title} — {exp.organization}
                        </span>
                        <span className="font-mono text-xs text-[#00E5A8]">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#9BAFC2]">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#00D9C0] uppercase">
                  Projects
                </h4>
                <div className="mt-2 space-y-2">
                  {projects.slice(0, 2).map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3.5"
                    >
                      <div className="font-semibold text-[#EAF2F8]">
                        {proj.title} — {proj.subtitle}
                      </div>
                      <p className="mt-1 text-xs text-[#9BAFC2]">{proj.contribution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#00D9C0] uppercase">
                  Core Skills &amp; Achievements
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#9BAFC2]">
                  {skillCategories
                    .map((c) => `${c.label}: ${c.skills.map((s) => s.name).join(', ')}`)
                    .join(' | ')}
                </p>
                <p className="mt-2 text-xs text-[#EAF2F8]">
                  Achievements: {certifications[3]?.title} · {certifications[4]?.title}
                </p>
              </div>

              {!profile.resumePdfUrl && (
                <p className="rounded-xl border border-dashed border-[#00E5A8]/30 bg-[#07111F] p-3 font-mono text-[11px] text-[#9BAFC2]">
                  Tip: Place your static PDF in <code>public/Mariya_Bhuriyaseth_Resume.pdf</code>{' '}
                  and set <code>resumePdfUrl</code> in <code>src/data/portfolioData.js</code> for
                  one-click binary PDF downloads, or use &ldquo;Print / Save as PDF&rdquo; above.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
