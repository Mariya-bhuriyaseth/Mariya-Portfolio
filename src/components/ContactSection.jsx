import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Copy,
  Check,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './MotionPrimitives';

export default function ContactSection({ onLinkNotice }) {
  const prefersReducedMotion = useReducedMotion();
  const { profile } = PORTFOLIO_DATA;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSocial = (platform, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onLinkNotice({
        title: `${platform} Profile Link`,
        message: `${platform} URL is currently a placeholder. Update profile.links.${platform.toLowerCase()} in src/data/portfolioData.js with your exact profile URL.`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="Contact"
          title="Let's Secure the Future Together."
          description="Open to Cybersecurity, VAPT, SOC Analyst, Junior Cybersecurity Analyst, and Digital Forensics internship or entry-level opportunities."
        />

        {/* Direct Channels Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="cyber-card grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="text-xl font-bold text-[#EAF2F8]">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BAFC2]">
                Reach out directly by email for internship inquiries, security project
                discussions, or technical collaborations.
              </p>
            </div>

            <div className="mt-8 border-t border-[#00E5A8]/15 pt-5">
              <p className="font-mono text-xs text-[#9BAFC2]">
                Status:{' '}
                <span className="text-[#00E5A8]">{profile.roleBadge}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {/* Email Card */}
            <div className="rounded-xl border border-[#00E5A8]/20 bg-[#0B1726]/90 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#00D9C0]">Email</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-[#00E5A8]/20 bg-[#101F30] px-2 py-0.5 font-mono text-[11px] text-[#00E5A8] hover:border-[#00E5A8]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1.5 flex items-center gap-2 text-sm font-medium break-all text-[#EAF2F8] hover:text-[#00E5A8]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#00E5A8]" />
                <span>{profile.email}</span>
              </a>
            </div>

            {/* Location Card */}
            <div className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/85 p-4">
              <span className="font-mono text-xs text-[#00D9C0]">Location</span>
              <div className="mt-1.5 flex items-center gap-2 text-sm text-[#EAF2F8]">
                <MapPin className="h-4 w-4 shrink-0 text-[#00D9C0]" />
                <span>{profile.location} (Open to Remote &amp; On-Site)</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              {profile.links.linkedin ? (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] px-4 py-3 text-xs font-semibold text-[#EAF2F8] transition-all hover:border-[#00D9C0] hover:text-[#00D9C0]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSocial('LinkedIn', profile.links.linkedin)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] px-4 py-3 text-xs font-semibold text-[#EAF2F8] transition-all hover:border-[#00D9C0] hover:text-[#00D9C0]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </button>
              )}

              {profile.links.github ? (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] px-4 py-3 text-xs font-semibold text-[#EAF2F8] transition-all hover:border-[#00E5A8] hover:text-[#00E5A8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSocial('GitHub', profile.links.github)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#00E5A8]/25 bg-[#0B1726] px-4 py-3 text-xs font-semibold text-[#EAF2F8] transition-all hover:border-[#00E5A8] hover:text-[#00E5A8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
