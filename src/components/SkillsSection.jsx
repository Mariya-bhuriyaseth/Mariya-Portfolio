import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Shield, Wrench, Code2, Server } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

const CATEGORY_ICONS = {
  cybersecurity: Shield,
  tools: Wrench,
  programming: Code2,
  platforms: Server,
};

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Security Domains, Tools & Engineering Stack"
          description="Categorized capabilities built through structured training, hands-on security labs, and academic/capstone development—presented honestly without inflated metrics."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
              selectedCategory === 'all'
                ? 'border border-[#00E5A8] bg-[#00E5A8]/15 text-[#00E5A8]'
                : 'border border-[#00E5A8]/20 bg-[#101F30]/75 text-[#9BAFC2] hover:border-[#00E5A8]/40 hover:text-[#EAF2F8]'
            }`}
          >
            All Categories
          </button>
          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Shield;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                  active
                    ? 'border border-[#00E5A8] bg-[#00E5A8]/15 text-[#00E5A8]'
                    : 'border border-[#00E5A8]/20 bg-[#101F30]/75 text-[#9BAFC2] hover:border-[#00E5A8]/40 hover:text-[#EAF2F8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={`grid gap-6 ${
              selectedCategory === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {visibleCategories.map((category, catIdx) => {
              const Icon = CATEGORY_ICONS[category.id] || Shield;
              return (
                <motion.div
                  key={category.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: catIdx * 0.06 }}
                  className="cyber-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#00E5A8]/15 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5A8]/30 bg-[#0B1726] text-[#00E5A8]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-[#EAF2F8]">
                          {category.label}
                        </h3>
                        <p className="text-xs text-[#9BAFC2]">{category.description}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#00D9C0]/25 bg-[#0B1726] px-2.5 py-1 font-mono text-[11px] text-[#00D9C0]">
                      {category.skills.length} items
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {category.skills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                        className="group relative overflow-hidden rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/85 p-3.5 transition-colors hover:border-[#00E5A8]/45"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[#EAF2F8] transition-colors group-hover:text-[#00E5A8]">
                            {skill.name}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                          <span className="text-[#00D9C0]">{skill.level}</span>
                          <span className="text-[#9BAFC2]">{skill.focus}</span>
                        </div>
                        {/* Subtle decorative indicator bar (qualitative accent, not a percentage claim) */}
                        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#101F30]">
                          <motion.div
                            initial={prefersReducedMotion ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.05 * idx }}
                            style={{ transformOrigin: 'left' }}
                            className="h-full w-full bg-gradient-to-r from-[#00E5A8]/65 to-[#00D9C0]/35"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
