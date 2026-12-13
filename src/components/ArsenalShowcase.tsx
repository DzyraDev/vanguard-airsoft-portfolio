import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Layers,
  Zap,
  Target,
  Volume2,
  VolumeX,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Wrench,
} from 'lucide-react';
import {
  WEAPON_ARSENAL,
  WeaponCategory,
  WeaponReplica,
  WeaponHotspot,
} from '../data/communityData';
import { WeaponBlueprintSVG } from './WeaponSVG';
import { AccessoryVisualPreview } from './AccessoryVisualPreview';
import {
  playEmptyClick,
  playReloadSound,
  playSelectorClick,
  playWeaponShot,
} from '../lib/soundEffects';

const CATEGORIES: WeaponCategory[] = [
  'ALL',
  'ASSAULT / CQB',
  'DMR / SNIPER',
  'SMG / PDW',
  'SIDEARM',
];

type FireMode = 'SAFE' | 'SEMI' | 'AUTO';

const PHOTO_MAP: Partial<Record<WeaponReplica['silhouetteType'], string>> = {
  mk18: '/images/rifle-mk18.jpg',
  dmr: '/images/rifle-dmr.jpg',
};

function enrichHotspots(weapon: WeaponReplica): WeaponHotspot[] {
  const staticMatch = WEAPON_ARSENAL.find(
    (w) => w.id === weapon.id || w.silhouetteType === weapon.silhouetteType
  );
  const merged: WeaponHotspot[] = weapon.hotspots.map((spot) => {
    const fallback = staticMatch?.hotspots.find(
      (s) => s.id === spot.id || s.label === spot.label
    );
    return {
      ...fallback,
      ...spot,
      slot: spot.slot || fallback?.slot || `ATTACHMENT // ${spot.label}`,
      brand: spot.brand || fallback?.brand || 'Vanguard Custom Spec',
      material: spot.material || fallback?.material || 'CNC Aluminum / Polymer',
      weight: spot.weight || fallback?.weight || '180 G',
      mount: spot.mount || fallback?.mount || 'MIL-STD-1913 / Modular',
      detailDesc:
        spot.detailDesc ||
        fallback?.detailDesc ||
        `${spot.partName} — ${spot.spec}. Terpasang sebagai modul taktis standar pada platform ${weapon.name}.`,
      features: spot.features || fallback?.features || [spot.spec],
    };
  });

  if (staticMatch) {
    for (const staticSpot of staticMatch.hotspots) {
      if (!merged.some((m) => m.id === staticSpot.id)) {
        merged.push(staticSpot);
      }
    }
  }

  return merged;
}

export const ArsenalShowcase: React.FC<{ weapons?: WeaponReplica[] }> = ({
  weapons = WEAPON_ARSENAL,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<WeaponCategory>('ALL');
  const [selectedWeaponId, setSelectedWeaponId] = useState<string>(weapons[0]?.id ?? WEAPON_ARSENAL[0].id);
  const [viewMode, setViewMode] = useState<'PHOTO' | 'BLUEPRINT'>('PHOTO');
  const [fireMode, setFireMode] = useState<FireMode>('SEMI');
  const [ammoCount, setAmmoCount] = useState<number>(30);
  const [firingPulse, setFiringPulse] = useState<number>(0);
  const [isRecoiling, setIsRecoiling] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [rightTab, setRightTab] = useState<'SPECS' | 'ACCESSORIES'>('SPECS');
  const [inspectingAccessory, setInspectingAccessory] = useState<WeaponHotspot | null>(null);

  const filteredWeapons =
    selectedCategory === 'ALL'
      ? weapons
      : weapons.filter((w) => w.category === selectedCategory);

  const activeWeapon =
    filteredWeapons.find((w) => w.id === selectedWeaponId) ?? filteredWeapons[0] ?? WEAPON_ARSENAL[0];

  const enrichedHotspots = enrichHotspots(activeWeapon);
  const [activeHotspot, setActiveHotspot] = useState<WeaponHotspot | null>(
    enrichedHotspots[0] ?? null
  );

  const hasPhoto = Boolean(PHOTO_MAP[activeWeapon.silhouetteType]);

  // Sync defaults when weapon changes
  useEffect(() => {
    const nextSpots = enrichHotspots(activeWeapon);
    setActiveHotspot(nextSpots[0] ?? null);
    setInspectingAccessory(null);
    setAmmoCount(activeWeapon.category === 'SIDEARM' ? 24 : 30);
    setViewMode(PHOTO_MAP[activeWeapon.silhouetteType] ? 'PHOTO' : 'BLUEPRINT');
  }, [activeWeapon]);

  const triggerTestFire = () => {
    if (fireMode === 'SAFE' || ammoCount <= 0) {
      playEmptyClick(isMuted);
      return;
    }

    const rounds = fireMode === 'AUTO' ? Math.min(3, ammoCount) : 1;
    setAmmoCount((prev) => Math.max(0, prev - rounds));

    const fireOnce = (delay: number) => {
      setTimeout(() => {
        playWeaponShot(activeWeapon.system, isMuted);
        setFiringPulse((p) => p + 1);
        setIsRecoiling(true);
        setTimeout(() => setIsRecoiling(false), 110);
      }, delay);
    };

    for (let i = 0; i < rounds; i++) {
      fireOnce(i * 95);
    }
  };

  const handleReload = () => {
    playReloadSound(isMuted);
    setAmmoCount(activeWeapon.category === 'SIDEARM' ? 24 : 30);
  };

  return (
    <section id="arsenal" className="relative py-24 bg-[#0B0D11] border-t border-zinc-900 overflow-hidden">
      <div className="absolute inset-0 bg-tactical-dots opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-xs tracking-[0.25em] text-amber-400 mb-2">
              SEC-02 // ARMORY &amp; LOADOUT SHOWCASE
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase tracking-tight">
              ARSENAL REPLIKA <span className="text-amber-400">STANDAR UNIT</span>
            </h2>
            <p className="mt-2 text-zinc-400 max-w-2xl text-sm sm:text-base">
              Inspeksi konfigurasi unit airsoft komunitas kami—lengkap dengan telemetri balistik,
              titik inspeksi komponen interaktif, mode X-Ray Blueprint, dan simulasi selector tembak.
            </p>
          </div>

          {/* Category Filter Pills with Framer Motion layoutId */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-zinc-950 border border-zinc-800 rounded-sm">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const first =
                      cat === 'ALL'
                        ? weapons[0]
                        : weapons.find((w) => w.category === cat);
                    if (first) setSelectedWeaponId(first.id);
                  }}
                  className={`relative px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                    isSelected ? 'text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="arsenalCategoryPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-amber-500 rounded-[2px]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Weapon Selector Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {filteredWeapons.map((weapon) => {
            const isSelected = weapon.id === activeWeapon.id;
            return (
              <button
                key={weapon.id}
                onClick={() => setSelectedWeaponId(weapon.id)}
                className={`text-left p-4 border transition-all clip-tactical-sm cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900/95 border-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.14)]'
                    : 'bg-zinc-950/70 border-zinc-800/90 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest mb-1">
                  <span className={isSelected ? 'text-amber-400' : 'text-zinc-500'}>
                    {weapon.system} PLATFORM
                  </span>
                  <span className="text-zinc-500">{weapon.fps} FPS</span>
                </div>
                <div className="font-display font-bold text-lg text-zinc-100 tracking-wide">
                  {weapon.name}
                </div>
                <div className="font-mono text-[11px] text-zinc-400 mt-0.5">{weapon.platform}</div>
              </button>
            );
          })}
        </div>

        {/* Interactive Inspection Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left/Main Visual Stage (7 cols) */}
          <div className="lg:col-span-7 relative flex flex-col justify-between bg-[#08090B] border border-zinc-800 p-5 sm:p-6 clip-tactical overflow-hidden min-h-[430px]">
            {/* Corner Reticle Marks */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-amber-500/60" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-amber-500/60" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-amber-500/60" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-amber-500/60" />

            {/* Top Stage Controls */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] tracking-[0.2em] text-amber-400">
                  {activeWeapon.code}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-wide">
                  {activeWeapon.name}
                </h3>
              </div>

              {/* View Mode Switch (Studio Render vs X-Ray Blueprint) + Audio Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted((m) => !m)}
                  title={isMuted ? 'Nyalakan Suara Tembakan' : 'Bisukan Suara'}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] tracking-wider border rounded transition-colors cursor-pointer ${
                    isMuted
                      ? 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-400 hover:bg-amber-500/20'
                  }`}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {isMuted ? 'MUTED' : 'SFX ON'}
                </button>

                <div className="flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded">
                <button
                  onClick={() => hasPhoto && setViewMode('PHOTO')}
                  disabled={!hasPhoto}
                  className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] tracking-wider rounded transition-colors cursor-pointer ${
                    viewMode === 'PHOTO' && hasPhoto
                      ? 'bg-amber-500 text-zinc-950 font-semibold'
                      : hasPhoto
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-zinc-700 cursor-not-allowed'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  STUDIO
                </button>
                <button
                  onClick={() => setViewMode('BLUEPRINT')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] tracking-wider rounded transition-colors cursor-pointer ${
                    viewMode === 'BLUEPRINT'
                      ? 'bg-amber-500 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Sliders className="w-3 h-3" />
                  BLUEPRINT
                </button>
                </div>
              </div>
            </div>

            {/* Weapon Canvas + Hotspots + Recoil Animation */}
            <div className="relative my-6 flex-1 flex items-center justify-center">
              <div className="absolute inset-0 bg-tactical-grid opacity-35 pointer-events-none" />

              <motion.div
                key={activeWeapon.id + viewMode}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: isRecoiling ? -12 : 0,
                  rotate: isRecoiling ? -0.9 : 0,
                }}
                transition={{
                  opacity: { duration: 0.35 },
                  x: { type: 'spring', stiffness: 700, damping: 18 },
                  rotate: { type: 'spring', stiffness: 700, damping: 18 },
                }}
                className="relative w-full aspect-[16/7] flex items-center justify-center"
              >
                {viewMode === 'PHOTO' && hasPhoto ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={PHOTO_MAP[activeWeapon.silhouetteType]}
                      alt={activeWeapon.name}
                      className="w-full h-full object-contain rounded mix-blend-lighten select-none"
                    />
                    {/* Muzzle flash overlay on photo mode */}
                    {firingPulse > 0 && (
                      <motion.div
                        key={firingPulse}
                        initial={{ opacity: 0.95, scale: 0.6 }}
                        animate={{ opacity: 0, scale: 1.8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-[4%] top-[41%] w-12 h-12 rounded-full bg-amber-400/60 blur-md pointer-events-none"
                      />
                    )}
                  </div>
                ) : (
                  <WeaponBlueprintSVG
                    type={activeWeapon.silhouetteType}
                    firingPulse={firingPulse}
                  />
                )}

                {/* Interactive Hotspots */}
                {enrichedHotspots.map((spot) => {
                  const isSpotActive = activeHotspot?.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => {
                        playSelectorClick(isMuted);
                        setActiveHotspot(spot);
                        setInspectingAccessory(spot);
                      }}
                      onMouseEnter={() => setActiveHotspot(spot)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      data-targetable="true"
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
                    >
                      <span
                        className={`relative flex items-center justify-center w-6 h-6 rounded-full border transition-all ${
                          isSpotActive
                            ? 'border-amber-400 bg-amber-500/30 scale-110'
                            : 'border-amber-500/60 bg-zinc-950/80 hover:border-amber-300'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        {isSpotActive && (
                          <span className="absolute inset-0 rounded-full border border-amber-400 animate-ping" />
                        )}
                      </span>
                      <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-7 px-1.5 py-0.5 bg-zinc-950/90 border border-zinc-800 font-mono text-[9px] tracking-widest text-amber-300 whitespace-nowrap">
                        {spot.label}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* Active Hotspot Detail Bar + Fire Selector Simulator */}
            <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-3 pt-4 border-t border-zinc-800/80">
              {/* Hotspot Callout */}
              <div className="md:col-span-7 bg-zinc-950/90 border border-zinc-800 p-3 rounded-sm flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeHotspot && (
                    <motion.div
                      key={activeHotspot.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-amber-400">
                          <Target className="w-3.5 h-3.5" />
                          {activeHotspot.slot || `INSPEKSI PART // ${activeHotspot.label}`}
                        </div>
                        <div className="font-display font-bold text-base text-white mt-0.5">
                          {activeHotspot.partName}
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                          {activeHotspot.spec}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          playSelectorClick(isMuted);
                          setInspectingAccessory(activeHotspot);
                        }}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-mono text-[10px] tracking-wider rounded-sm cursor-pointer transition-colors"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        DETAIL
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fire Mode Selector & Trigger Test */}
              <div className="md:col-span-5 bg-zinc-950/90 border border-zinc-800 p-3 rounded-sm flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                    SELECTOR
                  </span>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      ammoCount === 0 ? 'text-red-400 animate-pulse' : 'text-amber-400'
                    }`}
                  >
                    MAG: {String(ammoCount).padStart(2, '0')} BB
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['SAFE', 'SEMI', 'AUTO'] as FireMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        playSelectorClick(isMuted);
                        setFireMode(mode);
                      }}
                      className={`flex-1 py-1 font-mono text-[10px] tracking-wider border rounded-sm transition-colors cursor-pointer ${
                        fireMode === mode
                          ? mode === 'SAFE'
                            ? 'bg-zinc-700 border-zinc-500 text-white'
                            : 'bg-red-500/20 border-red-500 text-red-400 font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={triggerTestFire}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 font-mono text-[11px] font-bold tracking-wider rounded-sm transition-all cursor-pointer ${
                      fireMode === 'SAFE' || ammoCount === 0
                        ? 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:border-zinc-700'
                        : 'bg-amber-500 hover:bg-amber-400 text-zinc-950 shadow-[0_0_14px_rgba(245,158,11,0.35)]'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    {fireMode === 'SAFE' ? 'TERKUNCI' : ammoCount === 0 ? 'EMPTY' : 'TEST FIRE'}
                  </button>
                  <button
                    onClick={handleReload}
                    title="Reload Magazine"
                    className="p-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-sm cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Telemetry & Accessories Panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#101318] border border-zinc-800 p-6 clip-tactical">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-4 mb-5">
                <div className="flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800 rounded-sm">
                  <button
                    onClick={() => {
                      playSelectorClick(isMuted);
                      setRightTab('SPECS');
                    }}
                    className={`px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                      rightTab === 'SPECS'
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    SPESIFIKASI
                  </button>
                  <button
                    onClick={() => {
                      playSelectorClick(isMuted);
                      setRightTab('ACCESSORIES');
                    }}
                    className={`px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                      rightTab === 'ACCESSORIES'
                        ? 'bg-amber-500 text-zinc-950 font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    AKSESORIS ({enrichedHotspots.length})
                  </button>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] tracking-widest rounded">
                  CHRONO VERIFIED
                </span>
              </div>

              {rightTab === 'SPECS' ? (
                <>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                    {activeWeapon.description}
                  </p>

                  {/* Animated Ballistic Stat Bars */}
                  <div className="space-y-4">
                    <StatBar
                      label="MUZZLE VELOCITY (CHRONO 0.20g)"
                      value={`${activeWeapon.fps} FPS`}
                      percent={(activeWeapon.fps / activeWeapon.maxFps) * 100}
                      accent="amber"
                    />
                    <StatBar
                      label="RATE OF FIRE (ROF)"
                      value={`${activeWeapon.rps} RPS`}
                      percent={(activeWeapon.rps / 35) * 100}
                      accent="orange"
                    />
                    <StatBar
                      label="JARAK EFEKTIF"
                      value={`${activeWeapon.effectiveRange} METER`}
                      percent={(activeWeapon.effectiveRange / 100) * 100}
                      accent="emerald"
                    />
                  </div>

                  {/* Spec Grid */}
                  <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-zinc-800/80">
                    <div className="p-3 bg-zinc-950/70 border border-zinc-800/80 rounded-sm">
                      <div className="font-mono text-[10px] text-zinc-500">KALIBER &amp; BB</div>
                      <div className="font-mono text-xs text-zinc-100 mt-1">{activeWeapon.caliber}</div>
                    </div>
                    <div className="p-3 bg-zinc-950/70 border border-zinc-800/80 rounded-sm">
                      <div className="font-mono text-[10px] text-zinc-500">PANJANG LARAS</div>
                      <div className="font-mono text-xs text-zinc-100 mt-1">
                        {activeWeapon.barrelLength}
                      </div>
                    </div>
                    <div className="p-3 bg-zinc-950/70 border border-zinc-800/80 rounded-sm">
                      <div className="font-mono text-[10px] text-zinc-500">BERAT UNIT</div>
                      <div className="font-mono text-xs text-zinc-100 mt-1">{activeWeapon.weight}</div>
                    </div>
                    <div className="p-3 bg-zinc-950/70 border border-zinc-800/80 rounded-sm">
                      <div className="font-mono text-[10px] text-zinc-500">SISTEM PENGGERAK</div>
                      <div className="font-mono text-xs text-amber-400 mt-1">{activeWeapon.system}</div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-2.5">
                  <div className="font-mono text-[11px] text-zinc-400 mb-2">
                    Klik aksesoris untuk menyorot posisi pada unit &amp; membuka spesifikasi lengkap:
                  </div>
                  {enrichedHotspots.map((spot) => {
                    const isActive = activeHotspot?.id === spot.id;
                    return (
                      <div
                        key={spot.id}
                        onMouseEnter={() => setActiveHotspot(spot)}
                        onClick={() => {
                          playSelectorClick(isMuted);
                          setActiveHotspot(spot);
                          setInspectingAccessory(spot);
                        }}
                        data-targetable="true"
                        className={`p-3.5 border transition-all cursor-pointer rounded-sm ${
                          isActive
                            ? 'bg-amber-500/10 border-amber-500/70'
                            : 'bg-zinc-950/70 border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] tracking-widest text-amber-400">
                            {spot.slot}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                            <ZoomIn className="w-3 h-3 text-amber-400" />
                            INSPEKSI
                          </span>
                        </div>
                        <div className="font-display font-bold text-lg text-white mt-0.5">
                          {spot.partName}
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400 mt-0.5">
                          {spot.brand} • {spot.weight}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                MEMENUHI REGULASI FPS KOMUNITAS
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <Zap className="w-3.5 h-3.5" />
                BIO-BB ONLY
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tactical Accessory Detail Modal */}
      <AnimatePresence>
        {inspectingAccessory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectingAccessory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              key={inspectingAccessory.id}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0D1015] border border-amber-500/50 p-6 sm:p-8 clip-tactical shadow-[0_0_60px_rgba(0,0,0,0.9)]"
            >
              <button
                onClick={() => setInspectingAccessory(null)}
                aria-label="Tutup Detail Aksesoris"
                className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-amber-400 border border-zinc-800 hover:border-amber-500/40 rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-amber-400">
                <Wrench className="w-4 h-4" />
                {inspectingAccessory.slot} // {activeWeapon.name}
              </div>

              <h3 className="font-display font-bold text-3xl text-white mt-2">
                {inspectingAccessory.partName}
              </h3>
              <div className="font-mono text-xs text-zinc-400 mt-1 mb-4">
                SPEC RINGKAS: {inspectingAccessory.spec}
              </div>

              <AccessoryVisualPreview
                accessory={inspectingAccessory}
                weaponPhotoUrl={PHOTO_MAP[activeWeapon.silhouetteType]}
              />

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                {inspectingAccessory.detailDesc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">MANUFAKTUR</div>
                  <div className="font-mono text-xs text-white mt-1">
                    {inspectingAccessory.brand}
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">MATERIAL</div>
                  <div className="font-mono text-xs text-white mt-1">
                    {inspectingAccessory.material}
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">MOUNTING</div>
                  <div className="font-mono text-xs text-amber-400 mt-1">
                    {inspectingAccessory.mount}
                  </div>
                </div>
                <div className="p-3 bg-zinc-950 border border-zinc-800">
                  <div className="font-mono text-[10px] text-zinc-500">BOBOT</div>
                  <div className="font-mono text-xs text-white mt-1">
                    {inspectingAccessory.weight}
                  </div>
                </div>
              </div>

              {inspectingAccessory.features && inspectingAccessory.features.length > 0 && (
                <div className="space-y-2 mb-6">
                  <div className="font-mono text-[10px] tracking-widest text-zinc-400">
                    FITUR &amp; KEUNGGULAN TAKTIS
                  </div>
                  {inspectingAccessory.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Prev / Next Accessory Navigation */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    const idx = enrichedHotspots.findIndex((s) => s.id === inspectingAccessory.id);
                    const prev =
                      enrichedHotspots[(idx - 1 + enrichedHotspots.length) % enrichedHotspots.length];
                    if (prev) {
                      playSelectorClick(isMuted);
                      setActiveHotspot(prev);
                      setInspectingAccessory(prev);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-700 hover:border-amber-500 font-mono text-xs text-zinc-300 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  PART SEBELUMNYA
                </button>
                <span className="font-mono text-[11px] text-zinc-500">
                  {enrichedHotspots.findIndex((s) => s.id === inspectingAccessory.id) + 1} /{' '}
                  {enrichedHotspots.length}
                </span>
                <button
                  onClick={() => {
                    const idx = enrichedHotspots.findIndex((s) => s.id === inspectingAccessory.id);
                    const next = enrichedHotspots[(idx + 1) % enrichedHotspots.length];
                    if (next) {
                      playSelectorClick(isMuted);
                      setActiveHotspot(next);
                      setInspectingAccessory(next);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-zinc-700 hover:border-amber-500 font-mono text-xs text-zinc-300 cursor-pointer"
                >
                  PART BERIKUTNYA
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const StatBar: React.FC<{
  label: string;
  value: string;
  percent: number;
  accent: 'amber' | 'orange' | 'emerald';
}> = ({ label, value, percent, accent }) => {
  const colorClass =
    accent === 'amber'
      ? 'from-amber-500 to-yellow-300'
      : accent === 'orange'
      ? 'from-orange-500 to-red-400'
      : 'from-emerald-500 to-teal-300';

  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
        <span className="text-zinc-400">{label}</span>
        <span className="text-white font-semibold">{value}</span>
      </div>
      <div className="h-2 w-full bg-zinc-950 border border-zinc-800 overflow-hidden rounded-xs">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(8, percent))}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full bg-gradient-to-r ${colorClass}`}
        />
      </div>
    </div>
  );
};
