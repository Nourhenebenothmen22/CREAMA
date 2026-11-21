'use client';

import { useEffect, useRef, useState } from 'react';
import { Gauge, Sparkles } from 'lucide-react';

export default function ExtractionSimulation() {
  const [pressure, setPressure] = useState(9.0);
  const [isExtracting, setIsExtracting] = useState(true);
  const [seconds, setSeconds] = useState(24.5);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      // Subtle realistic pressure flutter (8.95 - 9.15 Bar)
      setPressure(Number((9.0 + (Math.random() - 0.5) * 0.2).toFixed(1)));
    }, 400);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 360);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 280);

    // Stream particles & Crema bubbles
    const bubbles: { x: number; y: number; r: number; alpha: number; vy: number }[] = [];
    for (let i = 0; i < 25; i++) {
      bubbles.push({
        x: width * 0.35 + Math.random() * (width * 0.3),
        y: height * 0.65 + Math.random() * 40,
        r: Math.random() * 3 + 1,
        alpha: Math.random() * 0.7 + 0.3,
        vy: -0.2 - Math.random() * 0.3,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Flowing extraction stream (Bottomless portafilter cone stream)
      const streamX = width * 0.5;
      const streamY = 0;
      const targetY = height * 0.7;

      // Dark espresso core stream
      const streamGrad = ctx.createLinearGradient(streamX - 8, 0, streamX + 8, 0);
      streamGrad.addColorStop(0, '#250F0C');
      streamGrad.addColorStop(0.3, '#662C18');
      streamGrad.addColorStop(0.7, '#B16E3B');
      streamGrad.addColorStop(1, '#250F0C');

      ctx.fillStyle = streamGrad;
      ctx.beginPath();
      ctx.moveTo(streamX - 7, streamY);
      ctx.quadraticCurveTo(streamX - 3, targetY * 0.5, streamX - 4, targetY);
      ctx.lineTo(streamX + 4, targetY);
      ctx.quadraticCurveTo(streamX + 3, targetY * 0.5, streamX + 7, streamY);
      ctx.closePath();
      ctx.fill();

      // Golden Crema shimmer on stream edge
      ctx.strokeStyle = 'rgba(223, 187, 135, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(streamX + 2, streamY);
      ctx.quadraticCurveTo(streamX + 3, targetY * 0.5, streamX + 2, targetY);
      ctx.stroke();

      // Fluid pool in glass / cup
      const poolY = height * 0.7;
      const poolHeight = height * 0.3;

      // Espresso Base
      ctx.fillStyle = '#250F0C';
      ctx.fillRect(width * 0.25, poolY + 22, width * 0.5, poolHeight);

      // Thick Golden Crema Head
      const cremaGrad = ctx.createLinearGradient(0, poolY, 0, poolY + 24);
      cremaGrad.addColorStop(0, '#DFBB87');
      cremaGrad.addColorStop(0.3, '#CC975E');
      cremaGrad.addColorStop(0.8, '#914B25');
      cremaGrad.addColorStop(1, '#491C12');

      ctx.fillStyle = cremaGrad;
      ctx.beginPath();
      ctx.ellipse(width * 0.5, poolY, width * 0.25, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      // Splash ripples where stream strikes
      ctx.strokeStyle = 'rgba(238, 221, 183, 0.8)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(streamX, poolY, 12, 4, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Animated Micro-bubbles on crema surface
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.y += b.vy;
        if (b.y < poolY - 5) {
          b.y = poolY + 15;
          b.x = width * 0.35 + Math.random() * (width * 0.3);
        }

        ctx.fillStyle = `rgba(238, 221, 183, ${b.alpha})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => cancelAnimationFrame(animId);
  }, [isExtracting]);

  return (
    <div className="relative w-full max-w-sm mx-auto overflow-hidden rounded-2xl border border-golden-caramel/30 bg-chocolate/60 backdrop-blur-md p-6 shadow-2xl">
      {/* Portafilter Header & Pressure Telemetry */}
      <div className="flex items-center justify-between border-b border-roasted-coffee/60 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-golden-caramel">
          <Gauge className="h-4 w-4" />
          <span>HYDROSTATIC PUMP</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-warm-crema">{pressure.toFixed(1)} BAR</span>
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      {/* Extraction Viewport Canvas */}
      <div className="relative h-60 w-full overflow-hidden rounded-xl bg-[#170907] border border-roasted-coffee/40 flex items-center justify-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-golden-caramel/10 blur-2xl rounded-full" />
        
        {/* Portafilter Spout Head */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-gradient-to-b from-[#662C18] to-[#3A1810] rounded-b-md border-b border-golden-caramel/40 z-20 flex items-center justify-center shadow-lg">
          <div className="w-4 h-1.5 bg-[#1A0A08] rounded-full" />
        </div>

        <canvas ref={canvasRef} className="relative z-10 w-full h-full" />
      </div>

      {/* Telemetry Footer */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px] text-warm-crema/80">
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Flow Time</span>
          <span className="text-milk-foam font-semibold">{seconds.toFixed(1)}s</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Yield</span>
          <span className="text-milk-foam font-semibold">36.2g</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Crema Depth</span>
          <span className="text-milk-foam font-semibold">12mm (33%)</span>
        </div>
      </div>
    </div>
  );
}
