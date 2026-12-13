import React from 'react';
import { motion } from 'framer-motion';

interface WeaponBlueprintSVGProps {
  type: 'mk18' | 'dmr' | 'mp5' | 'hi-capa';
  firingPulse: number;
}

export const WeaponBlueprintSVG: React.FC<WeaponBlueprintSVGProps> = ({ type, firingPulse }) => {
  const pathTransition = { duration: 1.05, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 800 320"
        className="w-full h-full max-h-[300px] drop-shadow-[0_0_24px_rgba(245,158,11,0.18)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="amberStroke" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#FBBF24" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#27272A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Technical CAD Reference Lines */}
        <line x1="40" y1="138" x2="760" y2="138" stroke="#F59E0B" strokeOpacity="0.14" strokeDasharray="6 6" />
        <line x1="390" y1="30" x2="390" y2="290" stroke="#F59E0B" strokeOpacity="0.1" strokeDasharray="4 4" />

        {type === 'mk18' && (
          <g>
            {/* Stock */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={pathTransition}
              d="M95 122 L205 122 L205 156 L175 156 L125 206 L82 206 L95 122 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Buffer Tube */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={pathTransition}
              x="205"
              y="124"
              width="75"
              height="24"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.6"
            />
            {/* Upper & Lower Receiver */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.1 }}
              d="M280 112 H455 V168 H392 L385 186 H342 L322 162 H280 V112 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Pistol Grip */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.15 }}
              d="M284 162 L262 246 L302 252 L324 166 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* Magazine */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.2 }}
              d="M396 168 L442 168 L458 262 L412 268 L396 168 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* RIS Handguard */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.18 }}
              x="455"
              y="112"
              width="165"
              height="44"
              rx="3"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Barrel & Suppressor */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.24 }}
              x="620"
              y="128"
              width="34"
              height="12"
              fill="#18181B"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.28 }}
              x="654"
              y="118"
              width="94"
              height="32"
              rx="4"
              fill="url(#bodyFill)"
              stroke="#EF4444"
              strokeWidth="2"
            />
            {/* Holographic Optic */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.3 }}
              d="M348 112 V82 H408 V112 M360 88 H396 V106 H360 Z"
              fill="url(#bodyFill)"
              stroke="#FBBF24"
              strokeWidth="1.8"
            />
            {/* PEQ-15 Laser Module */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.32 }}
              x="518"
              y="92"
              width="58"
              height="20"
              rx="2"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.6"
            />
            {/* Angled Foregrip */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.34 }}
              d="M522 156 L552 192 L584 192 L566 156 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
          </g>
        )}

        {type === 'dmr' && (
          <g>
            {/* Precision Stock */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={pathTransition}
              d="M65 118 H225 V178 L185 178 L155 202 H65 V118 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* SR-25 Receiver */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.1 }}
              d="M225 112 H440 V172 H372 L362 190 H315 L292 164 H225 V112 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Grip & 7.62 Mag */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.15 }}
              d="M242 164 L222 246 L262 250 L282 166 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.2 }}
              x="375"
              y="172"
              width="54"
              height="74"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* Long M-LOK Handguard */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.2 }}
              x="440"
              y="112"
              width="215"
              height="40"
              rx="3"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Fluted Suppressor */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.26 }}
              x="655"
              y="120"
              width="105"
              height="26"
              rx="4"
              fill="url(#bodyFill)"
              stroke="#EF4444"
              strokeWidth="2"
            />
            {/* LPVO Magnified Scope */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.3 }}
              d="M280 78 L315 84 H410 L446 74 V104 L410 96 H315 L280 102 Z"
              fill="url(#bodyFill)"
              stroke="#FBBF24"
              strokeWidth="2"
            />
            {/* Bipod */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.35 }}
              d="M590 152 L560 232 M605 152 L635 232 M580 152 H615"
              stroke="#F59E0B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {type === 'mp5' && (
          <g>
            {/* Retractable Stock */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={pathTransition}
              d="M140 120 H265 V158 H140 V120 M140 112 V188 H120 V112 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Receiver */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.1 }}
              d="M265 114 H485 V166 H410 L385 186 H335 L312 164 H265 V114 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Grip */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.16 }}
              d="M288 164 L270 248 L310 252 L326 168 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* Curved 9mm Mag */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.22 }}
              d="M425 166 Q435 225 468 272 L434 278 Q402 225 395 166 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* Integrated Tactical Forend */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.25 }}
              d="M485 116 H615 L625 162 H485 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* Muzzle / Suppressor */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.3 }}
              x="620"
              y="122"
              width="75"
              height="24"
              rx="3"
              fill="url(#bodyFill)"
              stroke="#EF4444"
              strokeWidth="2"
            />
            {/* Micro Red Dot */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.32 }}
              x="355"
              y="84"
              width="44"
              height="26"
              rx="3"
              fill="url(#bodyFill)"
              stroke="#FBBF24"
              strokeWidth="1.8"
            />
          </g>
        )}

        {type === 'hi-capa' && (
          <g>
            {/* Custom Slide */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={pathTransition}
              d="M230 92 H565 V134 H230 L215 116 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2.2"
            />
            {/* Threaded Outer Barrel */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.12 }}
              x="565"
              y="100"
              width="32"
              height="18"
              fill="#18181B"
              stroke="#EF4444"
              strokeWidth="1.8"
            />
            {/* Frame & Rail */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.16 }}
              d="M235 134 H545 V158 H392 L380 185 H330 L315 160 H235 Z"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {/* Stippled Grip & Magwell */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.22 }}
              d="M242 158 L205 268 H288 L320 160 Z"
              fill="url(#bodyFill)"
              stroke="url(#amberStroke)"
              strokeWidth="2"
            />
            {/* RMR Micro Reflex */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.28 }}
              d="M295 92 V68 H345 V92 Z"
              fill="url(#bodyFill)"
              stroke="#FBBF24"
              strokeWidth="1.8"
            />
            {/* TLR-1 Tac Light */}
            <motion.rect
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ ...pathTransition, delay: 0.32 }}
              x="468"
              y="158"
              width="78"
              height="32"
              rx="4"
              fill="url(#bodyFill)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
          </g>
        )}

        {/* Muzzle Flash & Tracer Round Effect when firingPulse > 0 */}
        {firingPulse > 0 && (
          <motion.g
            key={firingPulse}
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 0, x: 140 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <circle
              cx={type === 'hi-capa' ? 608 : type === 'mp5' ? 702 : 762}
              cy={type === 'hi-capa' ? 109 : 132}
              r="14"
              fill="#FBBF24"
              fillOpacity="0.6"
            />
            <line
              x1={type === 'hi-capa' ? 602 : type === 'mp5' ? 698 : 756}
              y1={type === 'hi-capa' ? 109 : 132}
              x2={type === 'hi-capa' ? 685 : type === 'mp5' ? 775 : 800}
              y2={type === 'hi-capa' ? 109 : 132}
              stroke="#FDE047"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </motion.g>
        )}
      </svg>
    </div>
  );
};
