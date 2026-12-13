import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Crosshair, Award, UserCheck } from 'lucide-react';
import { OPERATOR_ROSTER, OperatorProfile, SAFETY_CHARTER } from '../data/communityData';

interface SquadAndSafetyProps {
  operators?: OperatorProfile[];
  safetyRules?: { code: string; title: string; detail: string }[];
}

export const SquadAndSafety: React.FC<SquadAndSafetyProps> = ({
  operators = OPERATOR_ROSTER,
  safetyRules = SAFETY_CHARTER,
}) => {
  return (
    <>
      {/* SQUAD SECTION */}
      <section id="squad" className="relative py-24 bg-[#0B0D11] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="font-mono text-xs tracking-[0.25em] text-amber-400 mb-2">
              SEC-04 // COMMAND &amp; SPECIALISTS
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase tracking-tight">
              TIM INTI &amp; <span className="text-amber-400">OPERATOR</span>
            </h2>
            <p className="mt-2 text-zinc-400 max-w-2xl text-sm sm:text-base">
              Struktur skuadron taktis yang membimbing member baru, menjaga standar chrono, dan
              memimpin manuver di lapangan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {operators.map((op, index) => (
              <motion.div
                key={op.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative bg-[#11141B] border border-zinc-800 hover:border-amber-500/60 p-5 clip-tactical transition-colors flex flex-col justify-between"
              >
                {/* Top Callsign Header */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-widest mb-4">
                    <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      {op.badgeCode}
                    </span>
                    <span className="text-zinc-500">{op.yearsActive} THN AKTIF</span>
                  </div>

                  {/* Tactical Emblem Avatar */}
                  <div className="w-14 h-14 mb-4 flex items-center justify-center bg-zinc-950 border border-zinc-800 group-hover:border-amber-500/50 clip-tactical-sm">
                    <Crosshair className="w-7 h-7 text-amber-400/80 group-hover:rotate-45 transition-transform duration-300" />
                  </div>

                  <div className="font-mono text-[11px] tracking-[0.2em] text-amber-400">
                    {op.division}
                  </div>
                  <h3 className="font-display font-bold text-3xl text-white tracking-wide mt-0.5">
                    {op.callsign}
                  </h3>
                  <div className="text-xs text-zinc-400 font-medium">{op.realName}</div>
                  <div className="text-sm text-zinc-200 mt-1 font-medium">{op.role}</div>
                </div>

                {/* Bottom Loadout Specs */}
                <div className="mt-6 pt-4 border-t border-zinc-800/80 space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">UNIT:</span>
                    <span className="text-zinc-200">{op.primaryReplica}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">RECORD:</span>
                    <span className="text-emerald-400">{op.killsConfirmed}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 font-sans pt-1">{op.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFETY CHARTER / RULES OF ENGAGEMENT */}
      <section id="safety" className="relative py-24 bg-[#08090B] border-t border-zinc-900">
        <div className="absolute inset-0 bg-tactical-grid opacity-40 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-xs tracking-[0.25em] text-red-400 mb-2 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                SEC-05 // RULES OF ENGAGEMENT
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase tracking-tight">
                KODE ETIK &amp; <span className="text-amber-400">KESELAMATAN</span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-300">
              <Award className="w-4 h-4 text-amber-400" />
              SAFETY FIRST // ZERO TOLERANCE POLICY
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {safetyRules.map((rule, idx) => (
              <motion.div
                key={rule.code}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 bg-[#101216] border border-zinc-800 hover:border-red-500/40 transition-colors clip-tactical-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-red-400">
                    {rule.code}
                  </span>
                  <UserCheck className="w-4 h-4 text-zinc-500" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white tracking-wide">
                  {rule.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{rule.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
