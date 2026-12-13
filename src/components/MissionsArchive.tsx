import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, FileText, X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { MISSION_ARCHIVES, MissionReport } from '../data/communityData';

type MissionFilter = 'ALL' | MissionReport['type'];

const FILTERS: MissionFilter[] = [
  'ALL',
  'Night Ops',
  'CQB Tournament',
  'MilSim',
  'Charity Skirmish',
];

export const MissionsArchive: React.FC<{ missions?: MissionReport[] }> = ({
  missions = MISSION_ARCHIVES,
}) => {
  const [filter, setFilter] = useState<MissionFilter>('ALL');
  const [selectedMission, setSelectedMission] = useState<MissionReport | null>(null);

  const visibleMissions =
    filter === 'ALL'
      ? missions
      : missions.filter((m) => m.type === filter);

  return (
    <section id="missions" className="relative py-24 bg-[#08090B] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-xs tracking-[0.25em] text-amber-400 mb-2">
              SEC-03 // AFTER ACTION REPORTS
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase tracking-tight">
              PORTFOLIO OPERASI &amp; <span className="text-amber-400">EVENT</span>
            </h2>
            <p className="mt-2 text-zinc-400 max-w-2xl text-sm sm:text-base">
              Rekam jejak kegiatan skirmish mingguan, turnamen CQB kompetitif, hingga simulasi
              MilSim 24 jam bersama aliansi komunitas Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`relative px-3.5 py-1.5 font-mono text-[11px] tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                      : 'border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 bg-zinc-950'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Operational Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative mb-10 overflow-hidden border border-zinc-800 bg-[#0F1116] clip-tactical"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 overflow-hidden">
              <img
                src="/images/action-cqb.jpg"
                alt="Vanguard CQB Room Clearing"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/hero-operator.jpg';
                }}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0F1116]/40 to-[#0F1116]" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/90 text-white font-mono text-[10px] tracking-[0.2em] font-bold">
                LIVE ARCHIVE // TRACER OPS
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8">
              <div className="font-mono text-xs tracking-[0.2em] text-amber-400">
                HIGHLIGHT OPERASI // 2026
              </div>
              <h3 className="font-display font-bold text-3xl text-white mt-2">
                SIMULASI CQB &amp; ROOM CLEARING TERPADU
              </h3>
              <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                Setiap akhir pekan tim Vanguard menggelar latihan formasi stack-up, komunikasi
                tangan, dan skenario objective-based di arena indoor maupun hutan terbuka dengan
                pengawasan marshall bersertifikat.
              </p>
              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-zinc-800 font-mono">
                <div>
                  <div className="text-[10px] text-zinc-500">FREKUENSI</div>
                  <div className="text-sm text-white font-bold mt-0.5">2X / BULAN</div>
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500">LIMIT CQB</div>
                  <div className="text-sm text-amber-400 font-bold mt-0.5">350 FPS</div>
                </div>
                <div>
                  <div className="text-[10px] text-zinc-500">PEMULA</div>
                  <div className="text-sm text-emerald-400 font-bold mt-0.5">WELCOME</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mission Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleMissions.map((mission, idx) => (
              <motion.article
                key={mission.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => setSelectedMission(mission)}
                data-targetable="true"
                className="group relative p-6 bg-[#101217] border border-zinc-800 hover:border-amber-500/70 transition-all clip-tactical-sm cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-amber-400">
                    {mission.code}
                  </span>
                  <span className="px-2.5 py-0.5 bg-zinc-900 border border-zinc-700 font-mono text-[10px] tracking-wider text-zinc-300">
                    {mission.type}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-white group-hover:text-amber-400 transition-colors">
                  {mission.title}
                </h3>

                <p className="text-sm text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                  {mission.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-500" />
                      {mission.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-500" />
                      {mission.participants} OPS
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-amber-400 group-hover:translate-x-1 transition-transform">
                    BUKA DOSSIER <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* After Action Report Modal */}
      <AnimatePresence>
        {selectedMission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMission(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#0D1015] border border-amber-500/40 p-6 sm:p-8 clip-tactical shadow-[0_0_60px_rgba(0,0,0,0.9)]"
            >
              <button
                onClick={() => setSelectedMission(null)}
                aria-label="Tutup Dossier"
                className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-amber-400 border border-zinc-800 hover:border-amber-500/40 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-amber-400">
                <FileText className="w-4 h-4" />
                AFTER ACTION REPORT // {selectedMission.code}
              </div>

              <h3 className="font-display font-bold text-3xl text-white mt-2">
                {selectedMission.title}
              </h3>

              <div className="flex flex-wrap items-center gap-4 mt-2 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  {selectedMission.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  {selectedMission.date}
                </span>
              </div>

              <div className="mt-5 p-4 bg-zinc-950 border border-zinc-800 rounded-sm">
                <div className="font-mono text-[10px] tracking-widest text-amber-400 mb-1">
                  OBJEKTIF UTAMA
                </div>
                <p className="text-sm text-zinc-200">{selectedMission.objective}</p>
              </div>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                {selectedMission.summary}
              </p>

              <div className="grid grid-cols-3 gap-3 my-5">
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">DURASI</div>
                  <div className="font-mono text-xs text-white mt-1">
                    {selectedMission.metrics.duration}
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">KONDISI</div>
                  <div className="font-mono text-xs text-white mt-1">
                    {selectedMission.metrics.weather}
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">HASIL</div>
                  <div className="font-mono text-xs text-emerald-400 mt-1">
                    {selectedMission.metrics.result}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[10px] tracking-widest text-zinc-400">
                  CATATAN LAPANGAN
                </div>
                {selectedMission.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
