import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { CheckCircle2, ExternalLink, Layers, PlayCircle, UserCheck } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
      }
      className="cyber-card group relative flex flex-col justify-between rounded-2xl p-6 transition-shadow duration-300 hover:shadow-[0_18px_48px_-14px_rgba(0,229,168,0.2)] sm:p-7"
    >
      <div>
        {/* Header Badges */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00E5A8]/25 bg-[#0B1726] px-3 py-1 font-mono text-[11px] font-medium text-[#00E5A8]">
            <Layers className="h-3.5 w-3.5" />
            <span>{project.category}</span>
          </span>
          <span className="rounded-lg border border-[#00D9C0]/20 bg-[#0B1726] px-2.5 py-1 font-mono text-[11px] text-[#00D9C0]">
            {project.status}
          </span>
        </div>

        {/* Title & Overview */}
        <h3 className="text-2xl font-bold text-[#EAF2F8] transition-colors group-hover:text-[#00E5A8]">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#00D9C0]">{project.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-[#9BAFC2]">{project.overview}</p>

        {/* Key Features / Outcomes */}
        <div className="mt-5">
          <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-[#EAF2F8] uppercase">
            Key Highlights
          </h4>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-[#9BAFC2]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5A8]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Personal Contribution */}
        <div className="mt-5 rounded-xl border border-[#00E5A8]/15 bg-[#0B1726]/85 p-3.5">
          <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-[#00D9C0]">
            <UserCheck className="h-3.5 w-3.5" />
            <span>My Contribution</span>
          </div>
          <p className="text-xs leading-relaxed text-[#EAF2F8]/90">{project.contribution}</p>
        </div>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#EAF2F8]/10 bg-[#07111F]/80 px-2.5 py-1 font-mono text-[11px] text-[#9BAFC2]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Live Demo & Video Links */}
        {(project.liveDemoUrl || project.videoUrl) && (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-[#00E5A8]/15 pt-4">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#00E5A8]/35 bg-[#00E5A8]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00E5A8] transition-colors hover:border-[#00E5A8] hover:bg-[#00E5A8]/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#00D9C0]/35 bg-[#00D9C0]/10 px-4 py-2 font-mono text-xs font-semibold text-[#00D9C0] transition-colors hover:border-[#00D9C0] hover:bg-[#00D9C0]/20"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                <span>Demo Video</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
