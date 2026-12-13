import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Sparkles, ZoomIn } from 'lucide-react';
import { WeaponHotspot } from '../data/communityData';

interface AccessoryVisualPreviewProps {
  accessory: WeaponHotspot;
  weaponPhotoUrl?: string;
}

type VisualCategory =
  | 'optic'
  | 'scope'
  | 'laser'
  | 'suppressor'
  | 'grip'
  | 'bipod'
  | 'light'
  | 'internals'
  | 'barrel';

function resolveCategory(id: string, label: string): VisualCategory {
  const key = `${id} ${label}`.toLowerCase();
  if (key.includes('scope') || key.includes('lpvo')) return 'scope';
  if (key.includes('optic') || key.includes('reddot') || key.includes('rmr') || key.includes('dot'))
    return 'optic';
  if (key.includes('laser') || key.includes('peq')) return 'laser';
  if (key.includes('suppressor') || key.includes('tracer')) return 'suppressor';
  if (key.includes('grip')) return 'grip';
  if (key.includes('bipod') || key.includes('stabilizer')) return 'bipod';
  if (key.includes('light') || key.includes('tlr') || key.includes('handguard')) return 'light';
  if (key.includes('barrel') || key.includes('hopup') || key.includes('comp') || key.includes('thread'))
    return 'barrel';
  return 'internals';
}

export const AccessoryVisualPreview: React.FC<AccessoryVisualPreviewProps> = ({
  accessory,
  weaponPhotoUrl,
}) => {
  const category = resolveCategory(accessory.id, accessory.label);
  const [mode, setMode] = useState<'SCHEMATIC' | 'ZOOM'>(weaponPhotoUrl ? 'SCHEMATIC' : 'SCHEMATIC');
  const [featureActive, setFeatureActive] = useState<boolean>(true);

  const featureButtonLabel: Record<VisualCategory, string> = {
    optic: featureActive ? 'MATIKAN RETICLE' : 'NYALAKAN RETICLE',
    scope: featureActive ? 'MATIKAN ILLUMINATION' : 'NYALAKAN ILLUMINATION',
    laser: featureActive ? 'MATIKAN LASER IR/VIS' : 'AKTIFKAN LASER',
    suppressor: featureActive ? 'MATIKAN UV TRACER' : 'UJI KILAT UV TRACER',
    grip: featureActive ? 'SEMBUNYIKAN DIMENSI' : 'TAMPILKAN DIMENSI',
    bipod: featureActive ? 'LIPAT KAKI BIPOD' : 'BUKA KAKI BIPOD',
    light: featureActive ? 'MATIKAN SENTER 1000LM' : 'NYALAKAN SENTER',
    barrel: featureActive ? 'SEMBUNYIKAN ALUR R-HOP' : 'LIHAT ALUR PRESISI',
    internals: featureActive ? 'HENTIKAN SIKLUS' : 'SIMULASI SIKLUS GEAR',
  };

  return (
    <div className="relative bg-[#07080B] border border-zinc-800 rounded-sm overflow-hidden">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-zinc-950 border-b border-zinc-800/90">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('SCHEMATIC')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] tracking-wider rounded-xs cursor-pointer ${
              mode === 'SCHEMATIC'
                ? 'bg-amber-500 text-zinc-950 font-bold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Eye className="w-3 h-3" />
            VISUAL PART 2D
          </button>

          {weaponPhotoUrl && (
            <button
              type="button"
              onClick={() => setMode('ZOOM')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] tracking-wider rounded-xs cursor-pointer ${
                mode === 'ZOOM'
                  ? 'bg-amber-500 text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ZoomIn className="w-3 h-3" />
              ZOOM FOTO UNIT
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFeatureActive((v) => !v)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] tracking-wider border rounded-xs cursor-pointer transition-colors ${
            featureActive
              ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
              : 'bg-zinc-900 border-zinc-700 text-zinc-400'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          {featureButtonLabel[category]}
        </button>
      </div>

      {/* Visual Stage */}
      <div className="relative h-56 sm:h-64 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-tactical-grid opacity-45 pointer-events-none" />
        <div className="absolute inset-0 bg-radial from-amber-500/5 via-transparent to-transparent pointer-events-none" />

        {mode === 'ZOOM' && weaponPhotoUrl ? (
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {/* Magnified crop centered on hotspot (x%, y%) */}
            <motion.img
              initial={{ scale: 2.3, opacity: 0.7 }}
              animate={{ scale: 3.1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              src={weaponPhotoUrl}
              alt={accessory.partName}
              style={{
                transformOrigin: `${accessory.x}% ${accessory.y}%`,
              }}
              className="w-full h-full object-contain select-none"
            />
            {/* Optical Scope Vignette & Crosshair */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_70px_rgba(8,9,11,0.95)]" />
            <div className="absolute w-40 h-40 rounded-full border border-amber-400/50 pointer-events-none flex items-center justify-center">
              <div className="w-2 h-2 rounded-full border border-red-400/80" />
              <div className="absolute inset-x-0 h-px bg-amber-500/25" />
              <div className="absolute inset-y-0 w-px bg-amber-500/25" />
            </div>
            <div className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-widest text-amber-400 bg-zinc-950/85 px-2 py-0.5 border border-zinc-800">
              OPTICAL MAGNIFICATION // 3.1X ({accessory.x}%, {accessory.y}%)
            </div>
          </div>
        ) : (
          <AccessoryDetailSVG category={category} active={featureActive} />
        )}
      </div>
    </div>
  );
};

const AccessoryDetailSVG: React.FC<{ category: VisualCategory; active: boolean }> = ({
  category,
  active,
}) => {
  return (
    <svg
      viewBox="0 0 520 240"
      className="w-full h-full max-w-[460px] p-3 drop-shadow-[0_0_20px_rgba(245,158,11,0.16)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3F3F46" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#18181B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0.98" />
        </linearGradient>
        <linearGradient id="tanGrad" x1="0" y1="0" x2="520" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#785A3C" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#3B2A1A" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="lensGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle Picatinny Rail Base */}
      <g opacity="0.45">
        <rect x="60" y="196" width="400" height="12" fill="#18181B" stroke="#52525B" strokeWidth="1" />
        {[80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((x) => (
          <rect key={x} x={x} y="192" width="16" height="4" fill="#3F3F46" />
        ))}
      </g>

      {/* 1. HOLOGRAPHIC / RED DOT OPTIC */}
      {category === 'optic' && (
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          {/* Base Mount & QD Lever */}
          <rect x="130" y="168" width="230" height="24" rx="3" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="165" y="175" width="38" height="10" rx="2" fill="#27272A" stroke="#FBBF24" strokeWidth="1.2" />
          {/* Hood & Window */}
          <path d="M148 168 L162 66 H328 L344 168 Z" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="2.2" />
          <rect x="180" y="80" width="132" height="74" rx="6" fill="#09090B" stroke="#FBBF24" strokeWidth="1.6" />
          {/* Side Control Buttons */}
          <rect x="348" y="114" width="22" height="44" rx="2" fill="#27272A" stroke="#F59E0B" strokeWidth="1.4" />
          <circle cx="359" cy="128" r="4" fill="#F59E0B" />
          <circle cx="359" cy="144" r="4" fill="#EF4444" />
          {/* Illuminated Holographic Reticle */}
          {active && (
            <g>
              <rect x="180" y="80" width="132" height="74" rx="6" fill="url(#lensGlow)" />
              <circle cx="246" cy="117" r="21" stroke="#EF4444" strokeWidth="1.6" strokeDasharray="6 3" />
              <circle cx="246" cy="117" r="2.8" fill="#EF4444" />
              <line x1="246" y1="90" x2="246" y2="100" stroke="#EF4444" strokeWidth="1.6" />
              <line x1="246" y1="134" x2="246" y2="144" stroke="#EF4444" strokeWidth="1.6" />
              <line x1="219" y1="117" x2="229" y2="117" stroke="#EF4444" strokeWidth="1.6" />
              <line x1="263" y1="117" x2="273" y2="117" stroke="#EF4444" strokeWidth="1.6" />
            </g>
          )}
          <text x="246" y="48" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            HOLOGRAPHIC WINDOW // 1-MOA + 68-MOA RING
          </text>
        </motion.g>
      )}

      {/* 2. LPVO SCOPE */}
      {category === 'scope' && (
        <motion.g initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
          {/* Cantilever Mount */}
          <path d="M160 192 L180 142 H310 L325 192 H290 L282 164 H202 L192 192 Z" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="1.6" />
          {/* Scope Tube */}
          <path
            d="M72 86 L132 96 H356 L426 78 V154 L356 136 H132 L72 146 Z"
            fill="url(#metalGrad)"
            stroke="#F59E0B"
            strokeWidth="2.2"
          />
          {/* Mount Rings */}
          <rect x="176" y="90" width="26" height="52" rx="2" fill="#27272A" stroke="#FBBF24" strokeWidth="1.6" />
          <rect x="292" y="90" width="26" height="52" rx="2" fill="#27272A" stroke="#FBBF24" strokeWidth="1.6" />
          {/* Turrets */}
          <rect x="234" y="68" width="28" height="28" rx="2" fill="#27272A" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="248" cy="116" r="14" fill="#27272A" stroke="#F59E0B" strokeWidth="1.6" />
          {/* Killflash & Illuminated Lens */}
          <ellipse cx="426" cy="116" rx="10" ry="36" fill={active ? '#451A03' : '#09090B'} stroke="#FBBF24" strokeWidth="1.8" />
          {active && (
            <g>
              <line x1="426" y1="88" x2="426" y2="144" stroke="#EF4444" strokeWidth="1.2" opacity="0.85" />
              <line x1="418" y1="116" x2="434" y2="116" stroke="#EF4444" strokeWidth="1.2" opacity="0.85" />
              <circle cx="426" cy="116" r="3" fill="#EF4444" />
            </g>
          )}
          <text x="260" y="48" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            1-6X24 LPVO // CANTILEVER MOUNT + KILLFLASH
          </text>
        </motion.g>
      )}

      {/* 3. AN/PEQ-15 LASER MODULE */}
      {category === 'laser' && (
        <motion.g initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
          {/* Main Housing */}
          <path d="M118 96 H342 L364 114 V168 H118 V96 Z" fill="url(#tanGrad)" stroke="#F59E0B" strokeWidth="2.2" />
          <rect x="135" y="168" width="190" height="22" fill="#27272A" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Dual Emitter Lenses */}
          <circle cx="364" cy="128" r="12" fill="#18181B" stroke="#FBBF24" strokeWidth="1.8" />
          <circle cx="364" cy="154" r="9" fill="#18181B" stroke="#EF4444" strokeWidth="1.6" />
          {/* Mode Dial & Fire Button */}
          <circle cx="215" cy="132" r="18" fill="#18181B" stroke="#F59E0B" strokeWidth="1.6" />
          <rect x="255" y="112" width="46" height="18" rx="3" fill="#27272A" stroke="#FBBF24" strokeWidth="1.4" />
          {/* Laser Beam */}
          {active && (
            <g>
              <line x1="374" y1="128" x2="505" y2="128" stroke="#22C55E" strokeWidth="2.4" strokeDasharray="8 3" />
              <line x1="374" y1="154" x2="505" y2="154" stroke="#EF4444" strokeWidth="1.8" opacity="0.85" />
              <circle cx="502" cy="128" r="5" fill="#22C55E" />
            </g>
          )}
          <text x="240" y="64" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            AN/PEQ-15 // DUAL IR + VISIBLE LASER EMITTER
          </text>
        </motion.g>
      )}

      {/* 4. SUPPRESSOR & UV TRACER */}
      {category === 'suppressor' && (
        <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          {/* 4-Prong Flash Hider */}
          <rect x="76" y="106" width="54" height="32" fill="#27272A" stroke="#F59E0B" strokeWidth="1.6" />
          {/* QD Collar */}
          <rect x="130" y="92" width="38" height="60" rx="3" fill="#3F3F46" stroke="#FBBF24" strokeWidth="2" />
          {/* Suppressor Tube */}
          <rect x="168" y="94" width="232" height="56" rx="6" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="2.2" />
          {/* Baffle / UV Core Cutaway */}
          <rect x="200" y="106" width="176" height="32" rx="3" fill="#09090B" stroke="#F59E0B" strokeOpacity="0.45" strokeDasharray="4 3" />
          {active && (
            <g>
              <motion.circle
                animate={{ r: [10, 18, 10], opacity: [0.9, 0.4, 0.9] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                cx="396"
                cy="122"
                r="12"
                fill="#A855F7"
                fillOpacity="0.45"
              />
              <line x1="210" y1="122" x2="495" y2="122" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
              <circle cx="465" cy="122" r="5" fill="#BBF7D0" />
            </g>
          )}
          <text x="260" y="62" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            QD SUPPRESSOR // INTERNAL UV TRACER CORE (14MM CCW)
          </text>
        </motion.g>
      )}

      {/* 5. TACTICAL FOREGRIP */}
      {category === 'grip' && (
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {/* Upper Handguard Rail Section */}
          <rect x="120" y="54" width="280" height="28" rx="3" fill="#18181B" stroke="#71717A" strokeWidth="1.6" />
          {/* Angled / Vertical Grip */}
          <path
            d="M196 82 H292 L276 176 C274 186 265 190 254 190 H226 C216 190 208 184 206 174 L196 82 Z"
            fill="url(#tanGrad)"
            stroke="#F59E0B"
            strokeWidth="2.2"
          />
          {/* Stippled Grip Texture Grooves */}
          {[104, 120, 136, 152, 168].map((y) => (
            <line key={y} x1="214" y1={y} x2="270" y2={y} stroke="#FBBF24" strokeOpacity="0.45" strokeWidth="1.6" />
          ))}
          {/* Handstop Ridge */}
          <path d="M292 82 H326 L310 112 H286 Z" fill="#27272A" stroke="#F59E0B" strokeWidth="1.6" />
          {active && (
            <g stroke="#FBBF24" strokeOpacity="0.7" fontSize="10" fontFamily="monospace">
              <line x1="170" y1="82" x2="170" y2="190" strokeDasharray="3 3" />
              <text x="158" y="140" textAnchor="end" fill="#FBBF24" stroke="none">
                88 MM
              </text>
              <line x1="196" y1="208" x2="292" y2="208" strokeDasharray="3 3" />
            </g>
          )}
          <text x="260" y="34" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            MODULAR FOREGRIP // TEXTURED C-CLAMP ERGONOMICS
          </text>
        </motion.g>
      )}

      {/* 6. BIPOD */}
      {category === 'bipod' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect x="200" y="54" width="120" height="32" rx="4" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="2" />
          <motion.g
            animate={{ rotate: active ? 0 : -45 }}
            style={{ transformOrigin: '230px 86px' }}
          >
            <line x1="230" y1="86" x2="145" y2="188" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
            <circle cx="145" cy="188" r="8" fill="#27272A" stroke="#FBBF24" strokeWidth="2" />
          </motion.g>
          <motion.g
            animate={{ rotate: active ? 0 : 45 }}
            style={{ transformOrigin: '290px 86px' }}
          >
            <line x1="290" y1="86" x2="375" y2="188" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
            <circle cx="375" cy="188" r="8" fill="#27272A" stroke="#FBBF24" strokeWidth="2" />
          </motion.g>
          <text x="260" y="34" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            HARRIS S-BRM BIPOD // SPRING NOTCHED LEGS 6-9 INCH
          </text>
        </motion.g>
      )}

      {/* 7. TACTICAL WEAPON LIGHT */}
      {category === 'light' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect x="120" y="96" width="180" height="54" rx="5" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="2.2" />
          <rect x="300" y="88" width="54" height="70" rx="4" fill="#27272A" stroke="#FBBF24" strokeWidth="2" />
          <rect x="170" y="150" width="90" height="22" rx="2" fill="#27272A" stroke="#F59E0B" strokeWidth="1.6" />
          {active && (
            <polygon points="354,94 510,50 510,196 354,152" fill="#FEF08A" fillOpacity="0.22" />
          )}
          <text x="240" y="60" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            HIGH-OUTPUT WEAPONLIGHT // STROBE + MOMENTARY SWITCH
          </text>
        </motion.g>
      )}

      {/* 8. PRECISION BARREL & HOP-UP */}
      {category === 'barrel' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Rotary Hop-Up Chamber */}
          <path d="M90 76 H176 V154 H134 V182 H102 V154 H90 Z" fill="url(#metalGrad)" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="144" cy="116" r="22" fill="#27272A" stroke="#FBBF24" strokeWidth="1.8" />
          {/* 6.01mm Stainless Inner Barrel */}
          <rect x="176" y="106" width="268" height="20" fill="#52525B" stroke="#F59E0B" strokeWidth="1.8" />
          {active && (
            <g>
              <line x1="176" y1="116" x2="465" y2="116" stroke="#34D399" strokeWidth="2.5" strokeDasharray="6 4" />
              <circle cx="430" cy="116" r="5" fill="#34D399" />
            </g>
          )}
          <text x="260" y="54" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            CNC HOP-UP CHAMBER + 6.01MM PRECISION BARREL
          </text>
        </motion.g>
      )}

      {/* 9. GEARBOX / HPA / BLOWBACK INTERNALS */}
      {category === 'internals' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <path
            d="M110 82 H380 L405 112 V166 H250 L236 186 H145 L110 162 Z"
            fill="url(#metalGrad)"
            stroke="#F59E0B"
            strokeWidth="2.2"
          />
          {/* Cylinder */}
          <rect x="210" y="98" width="136" height="36" rx="4" fill="#27272A" stroke="#FBBF24" strokeWidth="1.6" />
          {/* Animated Gears */}
          {[165, 205, 245].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy="148"
              r="16"
              stroke="#F59E0B"
              strokeWidth="2"
              strokeDasharray="4 4"
              animate={active ? { rotate: i % 2 === 0 ? 360 : -360 } : { rotate: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: `${cx}px 148px` }}
            />
          ))}
          <text x="260" y="54" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
            INTERNAL PROPULSION // CNC GEARSET / PNEUMATIC ENGINE
          </text>
        </motion.g>
      )}
    </svg>
  );
};
