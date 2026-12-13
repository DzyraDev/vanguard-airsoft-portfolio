import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, AnimatePresence } from 'framer-motion';

export const TacticalBootSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 280);
    const t2 = setTimeout(() => setStep(2), 620);
    const t3 = setTimeout(() => onComplete(), 1150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090B] text-amber-400 select-none"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-50" />
      <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-40" />

      {/* Center Reticle Animation */}
      <div className="relative flex items-center justify-center w-40 h-40">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dashed border-amber-500/35"
        />
        <motion.div
          initial={{ scale: 1.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-24 h-24 border border-amber-500/60 rotate-45 flex items-center justify-center"
        >
          <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping" />
        </motion.div>
        {/* Crosshair ticks */}
        <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      </div>

      {/* Boot Telemetry */}
      <div className="mt-8 font-mono text-xs tracking-[0.25em] text-zinc-400 text-center space-y-1.5 z-10">
        <p className="text-amber-400 font-semibold">VANGUARD TACTICAL OPS // HUD v4.2</p>
        <p className="h-4">
          {step === 0 && 'CALIBRATING BALLISTIC OPTICS...'}
          {step === 1 && 'SYNCING SQUAD TELEMETRY & ARSENAL...'}
          {step >= 2 && 'TARGET LOCK ACQUIRED // CLEAR HOT'}
        </p>
      </div>

      <button
        onClick={onComplete}
        className="mt-8 font-mono text-[11px] tracking-widest text-zinc-500 hover:text-amber-400 transition-colors z-10 cursor-pointer"
      >
        [ SKIP INITIALIZATION ]
      </button>
    </motion.div>
  );
};

export const ReticleCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isTargeting, setIsTargeting] = useState(false);
  const [isFiring, setIsFiring] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-targetable="true"]');
      setIsTargeting(Boolean(interactive));
    };

    const onDown = () => setIsFiring(true);
    const onUp = () => setIsFiring(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 hidden lg:block"
    >
      <motion.div
        animate={{
          scale: isFiring ? 0.78 : isTargeting ? 1.35 : 1,
          rotate: isTargeting ? 45 : 0,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
        className="relative w-8 h-8 flex items-center justify-center"
      >
        {/* 4 Corner Brackets */}
        <span
          className={`absolute top-0 left-0 w-2 h-2 border-t border-l transition-colors ${
            isTargeting ? 'border-amber-400' : 'border-amber-500/45'
          }`}
        />
        <span
          className={`absolute top-0 right-0 w-2 h-2 border-t border-r transition-colors ${
            isTargeting ? 'border-amber-400' : 'border-amber-500/45'
          }`}
        />
        <span
          className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l transition-colors ${
            isTargeting ? 'border-amber-400' : 'border-amber-500/45'
          }`}
        />
        <span
          className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r transition-colors ${
            isTargeting ? 'border-amber-400' : 'border-amber-500/45'
          }`}
        />
        {/* Center Dot */}
        <span
          className={`w-1 h-1 rounded-full transition-colors ${
            isFiring ? 'bg-red-500 scale-150' : isTargeting ? 'bg-amber-400' : 'bg-amber-500/60'
          }`}
        />
      </motion.div>
    </motion.div>
  );
};

const SECTORS = [
  { id: 'hero', code: '01', label: 'BRIEFING' },
  { id: 'arsenal', code: '02', label: 'ARSENAL' },
  { id: 'missions', code: '03', label: 'OPERASI' },
  { id: 'squad', code: '04', label: 'SQUAD' },
  { id: 'safety', code: '05', label: 'KODE ETIK' },
  { id: 'enlist', code: '06', label: 'REKRUTMEN' },
];

export const TacticalScrollRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
  const [activeSector, setActiveSector] = useState('hero');
  const [rangeMeters, setRangeMeters] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      setRangeMeters(Math.round(v * 850));
    });

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTORS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTORS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSector(SECTORS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrollYProgress]);

  return (
    <aside className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-4 select-none">
      <div className="font-mono text-[10px] tracking-widest text-amber-400/80 bg-zinc-950/80 border border-zinc-800 px-2 py-1 rounded">
        RNG {String(rangeMeters).padStart(3, '0')}M
      </div>

      <div className="relative flex flex-col items-end gap-3 pr-3 border-r border-zinc-800">
        {/* Progress bar line */}
        <motion.div
          style={{ scaleY, originY: 0 }}
          className="absolute right-[-1px] top-0 w-[2px] h-full bg-gradient-to-b from-amber-400 via-amber-500 to-red-500"
        />

        {SECTORS.map((sec) => {
          const isActive = activeSector === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 6 }}
                    className="font-mono text-[10px] tracking-widest text-amber-400"
                  >
                    {sec.label}
                  </motion.span>
                )}
              </AnimatePresence>
              <span
                className={`font-mono text-[10px] transition-colors ${
                  isActive ? 'text-amber-400 font-bold' : 'text-zinc-600 group-hover:text-zinc-300'
                }`}
              >
                {sec.code}
              </span>
              <span
                className={`w-2 h-[2px] transition-all ${
                  isActive ? 'w-3.5 bg-amber-400' : 'bg-zinc-700 group-hover:bg-zinc-400'
                }`}
              />
            </a>
          );
        })}
      </div>
    </aside>
  );
};
