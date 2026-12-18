import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateMatch = () => setEnabled(mediaQuery.matches);
    updateMatch();

    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        const interactive = Boolean(
          target.closest('a, button, input, textarea, [role="button"], [data-cursor="pointer"]')
        );
        setIsInteractive(interactive);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Soft ambient emerald glow */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isInteractive ? 1.35 : 1,
          opacity: isInteractive ? 0.35 : 0.2,
        }}
        transition={{ duration: 0.2 }}
        className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,229,168,0.28)_0%,rgba(0,217,192,0.06)_45%,transparent_72%)] blur-xl"
      />

      {/* Precision cyber reticle ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isInteractive ? 38 : 26,
          height: isInteractive ? 38 : 26,
          borderColor: isInteractive ? 'rgba(0, 229, 168, 0.85)' : 'rgba(0, 217, 192, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="absolute rounded-full border"
      />
    </div>
  );
}
