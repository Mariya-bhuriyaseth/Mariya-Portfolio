import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Education"
          title="Academic Foundation"
          description="Strong academic standing in Computer Engineering paired with practical cybersecurity specialization."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {PORTFOLIO_DATA.education.map((edu, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`cyber-card relative overflow-hidden rounded-2xl p-6 sm:p-8 ${
                  isPrimary ? 'glow-emerald-soft lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E5A8]/30 bg-[#0B1726] text-[#00E5A8]">
                      {isPrimary ? (
                        <GraduationCap className="h-6 w-6" />
                      ) : (
                        <BookOpen className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <span className="font-mono text-xs text-[#00D9C0]">{edu.period}</span>
                      <h3 className="text-xl font-bold text-[#EAF2F8]">{edu.degree}</h3>
                    </div>
                  </div>
                  <span className="rounded-lg border border-[#00E5A8]/25 bg-[#0B1726] px-3 py-1 font-mono text-xs text-[#00E5A8]">
                    {edu.status}
                  </span>
                </div>

                <p className="text-base font-medium text-[#EAF2F8]/90">{edu.institution}</p>

                {/* Verified Academic Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {edu.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/85 p-3.5"
                    >
                      <div className="font-mono text-[11px] text-[#9BAFC2]">{metric.label}</div>
                      <div className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-[#00E5A8]">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#00E5A8]/15 pt-4">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#9BAFC2]"
                    >
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9C0]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
