import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { Shield, Lock, Terminal, Cpu, Network, Radar } from 'lucide-react';

const FLOATING_NODES = [
  { Icon: Shield, top: '12%', left: '6%', delay: 0 },
  { Icon: Lock, top: '26%', right: '7%', delay: 0.8 },
  { Icon: Terminal, top: '52%', left: '4%', delay: 1.5 },
  { Icon: Network, top: '68%', right: '5%', delay: 0.4 },
  { Icon: Radar, top: '84%', left: '10%', delay: 1.1 },
  { Icon: Cpu, top: '40%', right: '11%', delay: 1.9 },
];

export default function CyberBackground() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to('.cyber-float-icon', {
        y: -14,
        rotation: 4,
        duration: 3.6,
        ease: 'sine.inOut',
        stagger: {
          each: 0.45,
          yoyo: true,
          repeat: -1,
        },
      });

      gsap.fromTo(
        '.cyber-net-line',
        { strokeDashoffset: 180 },
        {
          strokeDashoffset: 0,
          duration: 14,
          ease: 'none',
          repeat: -1,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Fine animated cyber grid */}
      <div className="bg-cyber-grid animate-grid-drift absolute inset-0 opacity-70" />

      {/* Subtle ambient radial gradients */}
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #00E5A8 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 -right-32 h-[460px] w-[460px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #00D9C0 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 left-1/3 h-[420px] w-[420px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #00E5A8 0%, transparent 70%)' }}
      />

      {/* Subtle animated network connection lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cyberLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5A8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#00D9C0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00E5A8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          className="cyber-net-line"
          d="M -40 160 L 220 260 L 520 140 L 880 280 L 1280 120 L 1600 220"
          fill="none"
          stroke="url(#cyberLineGrad)"
          strokeWidth="1"
          strokeDasharray="10 14"
        />
        <path
          className="cyber-net-line"
          d="M -20 580 L 310 470 L 660 610 L 1040 460 L 1460 590"
          fill="none"
          stroke="url(#cyberLineGrad)"
          strokeWidth="1"
          strokeDasharray="8 16"
        />
        <circle cx="220" cy="260" r="3" fill="#00E5A8" />
        <circle cx="520" cy="140" r="3" fill="#00D9C0" />
        <circle cx="880" cy="280" r="3" fill="#00E5A8" />
        <circle cx="310" cy="470" r="3" fill="#00D9C0" />
        <circle cx="660" cy="610" r="3" fill="#00E5A8" />
      </svg>

      {/* Floating cybersecurity icons on larger screens */}
      <div className="hidden lg:block">
        {FLOATING_NODES.map(({ Icon, top, left, right }, idx) => (
          <div
            key={idx}
            className="cyber-float-icon absolute flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5A8]/15 bg-[#101F30]/35 text-[#00E5A8]/35 backdrop-blur-sm"
            style={{ top, left, right }}
          >
            <Icon className="h-4 w-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
