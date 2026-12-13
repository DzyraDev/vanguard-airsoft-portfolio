import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Crosshair, Shield, ArrowDownRight, Radio } from 'lucide-react';
import { COMMUNITY_STATS } from '../data/communityData';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

interface HeroSectionProps {
  heroContent?: {
    code?: string;
    title?: string;
    subtitle?: string;
    body?: string;
  };
  statsOverride?: {
    activeOperators?: number;
    totalOperations?: number;
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ heroContent, statsOverride }) => {
  const computedStats = COMMUNITY_STATS.map((s) => {
    if (s.code === 'STR-01' && statsOverride?.activeOperators) {
      return { ...s, value: Math.max(s.value, statsOverride.activeOperators) };
    }
    if (s.code === 'OPS-02' && statsOverride?.totalOperations) {
      return { ...s, value: Math.max(s.value, statsOverride.totalOperations) };
    }
    return s;
  });
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [0.55, 0.12]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-[#08090B]"
    >
      {/* Parallax Background Photography */}
      <motion.div
        style={{ y: bgY, opacity: bgOpacity }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/hero-operator.jpg"
          alt="Vanguard Tactical Operator"
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Atmospheric Gradients & Grid */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#08090B] via-[#08090B]/85 to-[#08090B]/45" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#08090B] via-transparent to-[#08090B]/70" />
      <div className="absolute inset-0 z-0 bg-tactical-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-scanlines opacity-25 pointer-events-none" />

      {/* Animated Laser Rangefinder Sweep */}
      <motion.div
        animate={{ y: ['0vh', '100vh'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/45 to-transparent z-10 pointer-events-none"
      />

      {/* Main Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto pt-8"
      >
        {/* Top Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center gap-3 px-3.5 py-1.5 mb-6 border border-amber-500/30 bg-zinc-950/80 backdrop-blur-sm rounded-sm"
        >
          <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-amber-400">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            {heroContent?.code || 'SECTOR // JABODETABEK - BANDUNG'}
          </span>
          <span className="text-zinc-700">|</span>
          <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400">
            EST. 2019 // UNIT TERVERIFIKASI
          </span>
        </motion.div>

        {/* Hero Headline */}
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[0.95]"
          >
            {heroContent?.title || 'PRESISI TAKTIS.'}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-orange-500 mt-1">
              {heroContent?.subtitle || 'KEHORMATAN DI MEDAN.'}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-6 text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed"
          >
            {heroContent?.body || (
              <>
                <strong className="text-zinc-100">Vanguard Tactical Ops</strong> adalah komunitas
                airsoftgun &amp; Military Simulation (MilSim) berbasis disiplin keselamatan tinggi,
                taktik CQB modern, dan rekayasa replika presisi. Bukan sekadar hobi—ini tentang
                kerja tim, sportivitas hit-call, dan brotherhood.
              </>
            )}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#arsenal"
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-base tracking-[0.14em] clip-tactical transition-all shadow-[0_0_28px_rgba(245,158,11,0.3)]"
            >
              <Crosshair className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              INSPEKSI ARSENAL
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#missions"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-zinc-700 hover:border-amber-500/70 bg-zinc-900/70 hover:bg-zinc-900 text-zinc-100 font-display font-semibold text-base tracking-[0.14em] clip-tactical transition-all"
            >
              <Shield className="w-4 h-4 text-amber-400" />
              ARSIP OPERASI &amp; MILSIM
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom HUD Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-14"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {computedStats.map((stat) => (
            <div
              key={stat.code}
              className="relative p-4 sm:p-5 bg-[#101216]/90 border border-zinc-800/90 hover:border-amber-500/40 transition-colors clip-tactical-sm backdrop-blur-sm"
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-500 mb-1">
                <span>{stat.code}</span>
                <span className="w-1.5 h-1.5 bg-amber-500/80 rounded-full" />
              </div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wide">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-amber-400/90 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
