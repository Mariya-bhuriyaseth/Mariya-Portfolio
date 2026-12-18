import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function RevealSection({ children, className = '', delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ index, eyebrow, title, description }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00E5A8]/25 bg-[#101F30]/80 px-3.5 py-1 font-mono text-xs tracking-wider text-[#00E5A8]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00E5A8]" />
        <span>{index}</span>
        <span className="text-[#9BAFC2]">//</span>
        <span className="uppercase">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-[#EAF2F8] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#9BAFC2] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  href,
  target,
  rel,
  download,
  ariaLabel,
  disabled = false,
}) {
  const buttonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || disabled || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
    setOffset({ x, y });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const motionProps = {
    ref: buttonRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: resetOffset,
    animate: prefersReducedMotion ? undefined : { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 320, damping: 20, mass: 0.4 },
    whileTap: prefersReducedMotion || disabled ? undefined : { scale: 0.97 },
    className,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick} disabled={disabled}>
      {children}
    </motion.button>
  );
}
