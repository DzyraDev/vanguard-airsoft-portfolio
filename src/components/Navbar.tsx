import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, Menu, X, ShieldAlert, ChevronRight, Lock } from 'lucide-react';

const NAV_LINKS = [
  { label: 'ARSENAL', href: '#arsenal', code: '02' },
  { label: 'OPERASI', href: '#missions', code: '03' },
  { label: 'SQUAD', href: '#squad', code: '04' },
  { label: 'KODE ETIK', href: '#safety', code: '05' },
];

interface NavbarProps {
  onOpenAdmin: () => void;
  apiOnline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, apiOnline }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/80 bg-[#08090B]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Emblem */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 flex items-center justify-center border border-amber-500/40 bg-amber-500/10 clip-tactical-sm group-hover:border-amber-400 transition-colors">
            <Crosshair className="w-5 h-5 text-amber-400 group-hover:rotate-90 transition-transform duration-500" />
          </div>
          <div>
            <div className="font-display font-bold text-lg tracking-[0.14em] text-zinc-100 leading-none">
              VANGUARD <span className="text-amber-400">OPS</span>
            </div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-zinc-500 mt-0.5">
              AIRSOFT &amp; MILSIM ID
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 font-mono text-xs tracking-[0.18em] text-zinc-400 hover:text-amber-400 transition-colors"
            >
              <span className="text-[10px] text-zinc-600 group-hover:text-amber-500/80">
                [{item.code}]
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Telemetry + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded border border-zinc-800 bg-zinc-950/70 font-mono text-[10px] tracking-wider text-zinc-400">
            <span
              className={`w-2 h-2 rounded-full ${
                apiOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
            {apiOnline ? 'API: POSTGRESQL LIVE' : 'MODE: STATIC PREVIEW'}
          </div>
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-zinc-700 hover:border-amber-500/70 bg-zinc-950 text-zinc-300 hover:text-amber-400 font-mono text-[11px] tracking-wider clip-tactical-sm transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            ADMIN
          </button>
          <a
            href="#enlist"
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-display font-bold text-sm tracking-[0.12em] clip-tactical-sm transition-all shadow-[0_0_20px_rgba(245,158,11,0.22)]"
          >
            GABUNG UNIT
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 border border-zinc-800 rounded text-zinc-300 hover:text-amber-400"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-800 bg-[#0A0C10]"
          >
            <div className="px-4 py-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-zinc-900 font-mono text-xs tracking-widest text-zinc-300 hover:text-amber-400"
                >
                  <span>{item.label}</span>
                  <span className="text-zinc-600">SEC-{item.code}</span>
                </a>
              ))}
              <a
                href="#enlist"
                onClick={() => setMobileOpen(false)}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 text-zinc-950 font-display font-bold text-sm tracking-widest clip-tactical-sm"
              >
                <ShieldAlert className="w-4 h-4" />
                REKRUTMEN OPERATOR
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-300 font-mono text-xs tracking-widest cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                DASHBOARD ADMIN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
