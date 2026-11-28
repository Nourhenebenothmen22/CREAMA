'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function PressureGauge({
  targetBar = 9.2,
  size = 64,
}: {
  targetBar?: number;
  size?: number;
}) {
  const [needleJitter, setNeedleJitter] = useState(0);

  // Subtle living hydraulic pressure flutter (simulating active rotary pump vibration)
  useEffect(() => {
    const interval = setInterval(() => {
      setNeedleJitter((Math.random() - 0.5) * 1.8);
    }, 180);
    return () => clearInterval(interval);
  }, []);

  // Dial angles: 0 BAR = -135deg, 16 BAR = 135deg (Total 270 degrees span)
  // Angle = -135 + (targetBar / 16) * 270
  const baseAngle = -135 + (targetBar / 16) * 270;
  const currentAngle = baseAngle + needleJitter;

  return (
    <div
      className="group relative flex items-center gap-3.5 cursor-pointer select-none"
      title="9.20 BAR Stabilized Rotary Hydrostatic Pressure"
    >
      {/* Precision Circular Gauge */}
      <div
        style={{ width: size, height: size }}
        className="relative flex items-center justify-center rounded-full border-2 border-golden-caramel/60 bg-gradient-to-b from-[#1C0A08] to-espresso shadow-[0_0_18px_rgba(204,151,94,0.3)] transition-transform duration-300 group-hover:scale-105"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className="absolute inset-0 pointer-events-none"
        >
          {/* Outer Bezel Ring */}
          <circle
            cx="50"
            cy="50"
            r="47"
            fill="none"
            stroke="#DFBB87"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />

          {/* Golden Target Extraction Arc (8.5 to 10 Bar) */}
          {/* Path from ~-15deg to ~40deg */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#CC975E"
            strokeWidth="3"
            strokeDasharray="28 220"
            strokeDashoffset="-38"
            strokeOpacity="0.85"
            className="drop-shadow-[0_0_6px_rgba(204,151,94,0.8)]"
          />

          {/* Dial Ticks (Every 2 Bar) */}
          {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((bar) => {
            const angle = -135 + (bar / 16) * 270;
            const rad = (angle * Math.PI) / 180;
            const isTarget = bar === 8 || bar === 10;
            const x1 = 50 + 38 * Math.cos(rad);
            const y1 = 50 + 38 * Math.sin(rad);
            const x2 = 50 + (isTarget ? 31 : 33) * Math.cos(rad);
            const y2 = 50 + (isTarget ? 31 : 33) * Math.sin(rad);
            return (
              <line
                key={bar}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isTarget ? '#FFF5E1' : '#DFBB87'}
                strokeWidth={isTarget ? 2 : 1.2}
                strokeOpacity={isTarget ? 0.95 : 0.55}
              />
            );
          })}

          {/* Subtitle Telemetry */}
          <text
            x="50"
            y="70"
            textAnchor="middle"
            fill="#DFBB87"
            fontSize="7"
            fontFamily="monospace"
            letterSpacing="0.15em"
            opacity="0.8"
          >
            BAR
          </text>
          <text
            x="50"
            y="35"
            textAnchor="middle"
            fill="#CC975E"
            fontSize="5.5"
            fontFamily="monospace"
            letterSpacing="0.2em"
            opacity="0.9"
          >
            CREMA
          </text>

          {/* Dynamic Needle */}
          <g
            style={{
              transformOrigin: '50px 50px',
              transform: `rotate(${currentAngle}deg)`,
              transition: 'transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {/* Tapered brass needle */}
            <polygon
              points="49,50 51,50 50.4,14 49.6,14"
              fill="#FFF5E1"
              className="drop-shadow-[0_0_4px_rgba(255,245,225,0.9)]"
            />
            {/* Counterbalance tail */}
            <line x1="50" y1="50" x2="50" y2="58" stroke="#CC975E" strokeWidth="1.5" />
          </g>

          {/* Central Pivot Jewel */}
          <circle cx="50" cy="50" r="4.5" fill="#662C18" stroke="#CC975E" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="2" fill="#FFF5E1" />
        </svg>

        {/* Glass reflection gloss */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none" />
      </div>

      {/* Metric readout */}
      <div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
          <span className="font-mono text-[10px] text-golden-caramel uppercase tracking-widest">
            Extraction Pressure
          </span>
        </div>
        <div className="flex items-baseline gap-1 mt-0.5">
          <span className="font-serif text-lg font-bold text-milk-foam">
            {(targetBar + needleJitter * 0.05).toFixed(1)}
          </span>
          <span className="font-mono text-[10px] text-warm-crema/80 uppercase">BAR PRECISION</span>
        </div>
      </div>
    </div>
  );
}
