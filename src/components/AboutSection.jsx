import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, ShieldAlert, SearchCode, Sparkles, Languages, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

const HIGHLIGHT_ICONS = [GraduationCap, ShieldAlert, SearchCode, Sparkles];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Building Secure Foundations Through Practical Exploration"
          description="Grounded in Computer Engineering fundamentals and driven by curiosity in vulnerability assessment, web application security, and digital forensics."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Overview Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="cyber-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#00D9C0]/25 bg-[#0B1726] px-3 py-1 font-mono text-xs text-[#00D9C0]">
                <span>profile.summary</span>
              </div>
              <p className="text-base leading-relaxed text-[#EAF2F8] sm:text-lg">
                {about.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9BAFC2] sm:text-base">
                {about.narrative}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#00E5A8]/15 pt-6">
              <div className="flex items-center gap-3 text-sm text-[#EAF2F8]">
                <Users className="h-4 w-4 shrink-0 text-[#00E5A8]" />
                <span>{profile.leadership}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#9BAFC2]">
                <Languages className="h-4 w-4 shrink-0 text-[#00D9C0]" />
                <span>Spoken Languages: {profile.languages.join(', ')}</span>
              </div>
            </div>
          </motion.div>

          {/* Animated Highlight Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="cyber-card group rounded-2xl p-6 transition-all"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] text-[#00E5A8] transition-colors group-hover:border-[#00E5A8] group-hover:bg-[#00E5A8]/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-md border border-[#00D9C0]/20 bg-[#0B1726] px-2.5 py-1 font-mono text-[11px] text-[#00D9C0]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#EAF2F8]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BAFC2]">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
