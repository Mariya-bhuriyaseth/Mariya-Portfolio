import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  FolderGit2,
  Mail,
  Github,
  Linkedin,
  Shield,
  Terminal,
  ScanLine,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';
import { handleResumeDownload } from '../utils/downloadResume';

const HERO_SNIPPETS = [
  'nmap -sV --script=http-headers target.local',
  'burpsuite --intercept-proxy 127.0.0.1:8080',
  'python3 deepshield_scan.py --inspect-url',
  'whoami -> mariya.bhuriyaseth // CE_2027',
];

export default function HeroSection({ onOpenResume, onLinkNotice }) {
  const prefersReducedMotion = useReducedMotion();
  const { profile } = PORTFOLIO_DATA;
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    const current = HERO_SNIPPETS[snippetIndex];
    if (prefersReducedMotion) {
      setTypedText(current);
      return;
    }

    let charIdx = 0;
    let pauseTimer = null;

    const typeTimer = setInterval(() => {
      charIdx += 1;
      setTypedText(current.slice(0, charIdx));
      if (charIdx >= current.length) {
        clearInterval(typeTimer);
        pauseTimer = setTimeout(() => {
          setSnippetIndex((prev) => (prev + 1) % HERO_SNIPPETS.length);
        }, 2100);
      }
    }, 42);

    return () => {
      clearInterval(typeTimer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [snippetIndex, prefersReducedMotion]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSocialClick = (platform, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onLinkNotice({
        title: `${platform} Profile Link`,
        message: `${platform} URL is currently a placeholder. Update profile.links.${platform.toLowerCase()} inside src/data/portfolioData.js with your exact profile URL.`,
      });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-7">
            {/* Animated Availability Badge */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#00E5A8]/30 bg-[#101F30]/85 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5A8] opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00E5A8]" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-[#00E5A8]">
                {profile.roleBadge}
              </span>
              <span className="hidden text-[#9BAFC2]/50 sm:inline">|</span>
              <span className="hidden items-center gap-1 font-mono text-[11px] text-[#9BAFC2] sm:inline-flex">
                <MapPin className="h-3 w-3 text-[#00D9C0]" />
                {profile.location}
              </span>
            </motion.div>

            {/* Name Tag */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mb-3 font-mono text-sm font-medium tracking-wider text-[#00D9C0]"
            >
              &gt;_ {profile.name}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="text-4xl font-bold tracking-tight text-[#EAF2F8] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              {profile.heroHeadingLine1}
              <span className="gradient-text-cyber mt-1 block">
                {profile.heroHeadingLine2}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 font-mono text-sm font-medium tracking-wide text-[#00E5A8]/90 sm:text-base"
            >
              {profile.subtitle}
            </motion.p>

            {/* Short Introduction */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#9BAFC2] sm:text-lg"
            >
              {profile.intro}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href={profile.resumePdfUrl || undefined}
                download={profile.resumePdfUrl ? 'Mariya_Bhuriyaseth_Resume.pdf' : undefined}
                onClick={
                  profile.resumePdfUrl
                    ? (e) => handleResumeDownload(e, profile.resumePdfUrl)
                    : onOpenResume
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5A8] to-[#00D9C0] px-5 py-3 text-sm font-semibold text-[#07111F] shadow-[0_8px_28px_rgba(0,229,168,0.28)] transition-shadow hover:shadow-[0_10px_34px_rgba(0,229,168,0.42)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#00E5A8]/35 bg-[#101F30]/85 px-5 py-3 text-sm font-semibold text-[#EAF2F8] transition-colors hover:border-[#00E5A8] hover:bg-[#101F30]"
              >
                <FolderGit2 className="h-4 w-4 text-[#00E5A8]" />
                <span>View Projects</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAF2F8]/15 bg-[#0B1726]/90 px-5 py-3 text-sm font-semibold text-[#9BAFC2] transition-colors hover:border-[#00D9C0]/50 hover:text-[#EAF2F8]"
              >
                <Mail className="h-4 w-4 text-[#00D9C0]" />
                <span>Contact Me</span>
              </MagneticButton>

              <div className="flex items-center gap-2.5 pl-1">
                {profile.links.github ? (
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    title="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5A8]/20 bg-[#101F30]/80 text-[#9BAFC2] transition-all hover:-translate-y-0.5 hover:border-[#00E5A8] hover:text-[#00E5A8]"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSocialClick('GitHub', profile.links.github)}
                    aria-label="GitHub Profile"
                    title="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5A8]/20 bg-[#101F30]/80 text-[#9BAFC2] transition-all hover:-translate-y-0.5 hover:border-[#00E5A8] hover:text-[#00E5A8]"
                  >
                    <Github className="h-5 w-5" />
                  </button>
                )}

                {profile.links.linkedin ? (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5A8]/20 bg-[#101F30]/80 text-[#9BAFC2] transition-all hover:-translate-y-0.5 hover:border-[#00D9C0] hover:text-[#00D9C0]"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSocialClick('LinkedIn', profile.links.linkedin)}
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00E5A8]/20 bg-[#101F30]/80 text-[#9BAFC2] transition-all hover:-translate-y-0.5 hover:border-[#00D9C0] hover:text-[#00D9C0]"
                  >
                    <Linkedin className="h-5 w-5" />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Target Internship Roles Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              <span className="font-mono text-xs text-[#9BAFC2]">Target Roles:</span>
              {profile.targetRoles.slice(0, 4).map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-[#00E5A8]/15 bg-[#0B1726]/80 px-2.5 py-1 font-mono text-[11px] text-[#EAF2F8]/90"
                >
                  {role}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right column: Profile Frame + Animated Cyber Terminal Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="cyber-card glow-emerald-soft relative overflow-hidden rounded-2xl p-5 sm:p-6">
              {/* Top Profile Frame Row */}
              <div className="flex items-center gap-4 border-b border-[#00E5A8]/15 pb-5 sm:gap-5">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
                  {/* Animated rotating ring */}
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-2xl border border-dashed border-[#00E5A8]/50"
                  />
                  <div className="relative flex h-[98px] w-[98px] items-center justify-center overflow-hidden rounded-xl border border-[#00D9C0]/40 bg-gradient-to-br from-[#101F30] to-[#07111F] sm:h-[114px] sm:w-[114px]">
                    {profile.profileImageUrl ? (
                      <img
                        src={profile.profileImageUrl}
                        alt={profile.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center">
                        <span className="font-['Space_Grotesk'] text-2xl font-bold tracking-wider text-[#00E5A8] sm:text-3xl">
                          {profile.initials}
                        </span>
                        <span className="font-mono text-[10px] text-[#9BAFC2]">PHOTO</span>
                      </div>
                    )}
                    {!prefersReducedMotion && (
                      <div className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#00E5A8]/25 to-transparent" />
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-[#00E5A8]" />
                    <span className="truncate font-['Space_Grotesk'] text-base font-semibold text-[#EAF2F8]">
                      {profile.name}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#00D9C0]">
                    Diploma in Computer Engineering
                  </p>
                  <p className="mt-0.5 text-xs text-[#9BAFC2]">
                    CGPA 9.38 · Rank 9 · Expected 2027
                  </p>
                </div>
              </div>

              {/* Mini Animated Terminal Window */}
              <div className="mt-5 overflow-hidden rounded-xl border border-[#00E5A8]/20 bg-[#07111F]/95">
                <div className="flex items-center justify-between border-b border-[#00E5A8]/15 bg-[#0B1726] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00E5A8]/85" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#9BAFC2]">
                    <Terminal className="h-3 w-3 text-[#00E5A8]" />
                    <span>sec-probe@portfolio</span>
                  </span>
                </div>

                <div className="space-y-3 p-4 font-mono text-xs">
                  <div className="text-[#9BAFC2]">
                    <span className="text-[#00E5A8]">visitor@portfolio:~$</span>{' '}
                    <span className="text-[#EAF2F8]">{typedText}</span>
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#00E5A8] align-middle" />
                  </div>

                  <div className="space-y-1.5 border-l-2 border-[#00E5A8]/30 pl-3 text-[11px] leading-relaxed text-[#9BAFC2]">
                    <div>
                      <span className="text-[#00D9C0]">[FOCUS]</span> VAPT · OWASP Top 10 · Threat Analysis
                    </div>
                    <div>
                      <span className="text-[#00D9C0]">[STACK]</span> Kali Linux · Burp Suite · Nmap · Python
                    </div>
                    <div>
                      <span className="text-[#00D9C0]">[LABS]</span> TryHackMe · OWASP Juice Shop
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#00E5A8]">
                      <ScanLine className="h-3.5 w-3.5" />
                      Interactive shell available below
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollTo('terminal')}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EAF2F8] transition-colors hover:text-[#00E5A8]"
                    >
                      <span>Launch</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtle verified snapshot metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3 text-center">
                  <div className="font-['Space_Grotesk'] text-lg font-bold text-[#00E5A8]">
                    9.38
                  </div>
                  <div className="font-mono text-[10px] text-[#9BAFC2]">CGPA</div>
                </div>
                <div className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3 text-center">
                  <div className="font-['Space_Grotesk'] text-lg font-bold text-[#00D9C0]">
                    Top 10
                  </div>
                  <div className="font-mono text-[10px] text-[#9BAFC2]">GDG / 243 Teams</div>
                </div>
                <div className="rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/80 p-3 text-center">
                  <div className="font-['Space_Grotesk'] text-lg font-bold text-[#EAF2F8]">
                    2027
                  </div>
                  <div className="font-mono text-[10px] text-[#9BAFC2]">Diploma Grad</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
