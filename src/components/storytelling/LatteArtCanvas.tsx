'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export type PatternType = 'rosetta' | 'tulip' | 'heart';

interface LatteArtCanvasProps {
  progress?: number;
}

export default function LatteArtCanvas({}: LatteArtCanvasProps) {
  const [selectedPattern, setSelectedPattern] = useState<PatternType>('rosetta');

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto aspect-square rounded-full p-4">
      {/* Cup Rim & Dark Espresso Basin */}
      <div className="relative w-full h-full rounded-full border-8 border-[#3A1810] bg-[#1E0B08] shadow-[inset_0_10px_30px_rgba(0,0,0,0.8),0_15px_35px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden">
        {/* Swirling Crema Background Texture */}
        <div className="absolute inset-0 bg-radial-gradient from-[#914B25] via-[#491C12] to-[#250F0C] opacity-90" />
        
        {/* Golden Tiger Crema Rings */}
        <div className="absolute inset-2 rounded-full border border-golden-caramel/20 pointer-events-none" />
        <div className="absolute inset-6 rounded-full border border-warm-crema/10 pointer-events-none" />

        {/* Animated SVG Patterns */}
        <svg
          viewBox="0 0 400 400"
          className="relative z-10 w-4/5 h-4/5 drop-shadow-[0_4px_12px_rgba(37,15,12,0.8)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {selectedPattern === 'rosetta' && (
            <g key="rosetta">
              {/* Central Stem */}
              <motion.path
                d="M200 340 L200 80"
                stroke="#EEDDB7"
                strokeWidth="7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 } as any}
                animate={{ pathLength: 1, opacity: 0.95 } as any}
                transition={{ duration: 1.8, ease: 'easeInOut' }}
              />

              {/* Symmetrical leaves radiating from stem */}
              {[
                // Bottom tier
                { d: 'M200 310 C160 300 130 290 120 280 C150 270 180 285 200 295', delay: 0.2 },
                { d: 'M200 310 C240 300 270 290 280 280 C250 270 220 285 200 295', delay: 0.25 },
                // Tier 2
                { d: 'M200 275 C150 260 120 245 110 235 C145 230 180 250 200 260', delay: 0.4 },
                { d: 'M200 275 C250 260 280 245 290 235 C255 230 220 250 200 260', delay: 0.45 },
                // Tier 3
                { d: 'M200 240 C145 220 120 200 115 190 C150 190 180 215 200 225', delay: 0.6 },
                { d: 'M200 240 C255 220 280 200 285 190 C250 190 220 215 200 225', delay: 0.65 },
                // Tier 4
                { d: 'M200 205 C155 185 130 165 125 155 C160 155 185 180 200 190', delay: 0.8 },
                { d: 'M200 205 C245 185 270 165 275 155 C240 155 215 180 200 190', delay: 0.85 },
                // Tier 5 (Near top)
                { d: 'M200 170 C165 150 145 135 140 125 C170 125 190 148 200 155', delay: 1.0 },
                { d: 'M200 170 C235 150 255 135 260 125 C230 125 210 148 200 155', delay: 1.05 },
                // Top Heart Crown
                { d: 'M200 120 C180 85 140 90 155 120 C170 140 200 155 200 155 C200 155 230 140 245 120 C260 90 220 85 200 120 Z', delay: 1.25 },
              ].map((leaf, idx) => (
                <motion.path
                  key={idx}
                  d={leaf.d}
                  fill="#EEDDB7"
                  stroke="#DFBB87"
                  strokeWidth="2"
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.95 }}
                  transition={{ duration: 1.2, delay: leaf.delay, ease: 'easeOut' }}
                />
              ))}
            </g>
          )}

          {selectedPattern === 'tulip' && (
            <g key="tulip">
              {/* Stacked Tulip Petals from base to crown */}
              {[
                // Base tier
                { d: 'M130 290 C130 230 270 230 270 290 C250 320 150 320 130 290 Z', delay: 0.1 },
                // Tier 2
                { d: 'M140 240 C140 185 260 185 260 240 C240 265 160 265 140 240 Z', delay: 0.35 },
                // Tier 3
                { d: 'M150 190 C150 140 250 140 250 190 C230 215 170 215 150 190 Z', delay: 0.6 },
                // Tier 4
                { d: 'M160 145 C160 100 240 100 240 145 C225 168 175 168 160 145 Z', delay: 0.85 },
                // Top Heart Cap
                { d: 'M200 95 C185 65 150 70 165 95 C175 110 200 125 200 125 C200 125 225 110 235 95 C250 70 215 65 200 95 Z', delay: 1.1 },
              ].map((tier, idx) => (
                <motion.path
                  key={idx}
                  d={tier.d}
                  fill="#EEDDB7"
                  stroke="#DFBB87"
                  strokeWidth="2.5"
                  initial={{ scale: 0, opacity: 0, y: 30 }}
                  animate={{ scale: 1, opacity: 0.96, y: 0 }}
                  transition={{ duration: 1.1, delay: tier.delay, ease: 'easeOut' }}
                />
              ))}

              {/* Cut-through strike down the center */}
              <motion.path
                d="M200 65 L200 330"
                stroke="#491C12"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 } as any}
                animate={{ pathLength: 1, opacity: 0.8 } as any}
                transition={{ duration: 1.4, delay: 1.3, ease: 'easeInOut' }}
              />
            </g>
          )}

          {selectedPattern === 'heart' && (
            <g key="heart">
              {/* Outer soft heart halo */}
              <motion.path
                d="M200 130 C150 40 70 80 100 165 C130 235 200 290 200 290 C200 290 270 235 300 165 C330 80 250 40 200 130 Z"
                fill="#EEDDB7"
                stroke="#DFBB87"
                strokeWidth="4"
                initial={{ scale: 0.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.95 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
              {/* Inner concentric heart */}
              <motion.path
                d="M200 150 C165 75 105 105 130 170 C155 225 200 265 200 265 C200 265 245 225 270 170 C295 105 235 75 200 150 Z"
                fill="#DFBB87"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.7 }}
                transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
              />
              {/* Center pull-through */}
              <motion.path
                d="M200 70 L200 310"
                stroke="#662C18"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 } as any}
                animate={{ pathLength: 1 } as any}
                transition={{ duration: 1.2, delay: 0.8, ease: 'easeInOut' }}
              />
            </g>
          )}
        </svg>
      </div>

      {/* Pattern Switcher Tabs */}
      <div className="flex items-center gap-2 mt-4 bg-chocolate/80 border border-roasted-coffee/60 rounded-full p-1 backdrop-blur-md">
        {(['rosetta', 'tulip', 'heart'] as const).map((pattern) => (
          <button
            key={pattern}
            onClick={() => setSelectedPattern(pattern)}
            className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
              selectedPattern === pattern
                ? 'bg-golden-caramel text-espresso font-semibold shadow-md'
                : 'text-warm-crema/70 hover:text-milk-foam'
            }`}
          >
            {pattern}
          </button>
        ))}
      </div>
    </div>
  );
}
