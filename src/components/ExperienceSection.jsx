import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Briefcase, ChevronDown, Calendar, CheckCircle2, Activity } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState(PORTFOLIO_DATA.experience[0]?.id || null);

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="Experience & Training"
          title="Internships & Practical Cybersecurity Training"
          description="Chronological record of remote internship training, structured skill-based programs, and continuous hands-on security labs."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical animated timeline rail */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-[#00E5A8] via-[#00D9C0]/50 to-transparent sm:left-6"
          />

          <div className="space-y-5">
            {PORTFOLIO_DATA.experience.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Animated timeline node */}
                  <div className="absolute top-6 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#00E5A8] bg-[#07111F] shadow-[0_0_16px_rgba(0,229,168,0.35)] sm:left-3.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.status === 'Active' ? 'bg-[#00D9C0]' : 'bg-[#00E5A8]'
                      }`}
                    />
                  </div>

                  <div className="cyber-card overflow-hidden rounded-2xl transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00E5A8]/25 bg-[#0B1726] px-2.5 py-0.5 font-mono text-[11px] text-[#00E5A8]">
                            {item.status === 'Active' ? (
                              <Activity className="h-3 w-3" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            <span>{item.status}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9BAFC2]">
                            <Calendar className="h-3.5 w-3.5 text-[#00D9C0]" />
                            <span>{item.period}</span>
                          </span>
                          <span className="rounded-md border border-[#EAF2F8]/10 bg-[#07111F] px-2 py-0.5 font-mono text-[11px] text-[#9BAFC2]">
                            {item.type}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold text-[#EAF2F8] sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#00D9C0]">
                          <Briefcase className="h-4 w-4 shrink-0" />
                          <span>{item.organization}</span>
                        </p>
                      </div>

                      <motion.span
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00E5A8]/20 bg-[#0B1726] text-[#9BAFC2]"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#00E5A8]/15 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                            <p className="text-sm leading-relaxed text-[#EAF2F8]/90">
                              {item.summary}
                            </p>
                            <ul className="mt-3.5 space-y-2">
                              {item.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex items-start gap-2.5 text-sm text-[#9BAFC2]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5A8]" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
