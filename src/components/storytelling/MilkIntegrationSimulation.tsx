'use client';

import { useEffect, useRef, useState } from 'react';
import { Droplet, Thermometer } from 'lucide-react';

export default function MilkIntegrationSimulation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [temperature, setTemperature] = useState(62.0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 360);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 280);

    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.03;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const cupRadius = 85;

      // Cup Interior base (Espresso pool)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, cupRadius, 0, Math.PI * 2);
      ctx.clip();

      // Deep espresso base gradient
      const baseGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, cupRadius);
      baseGrad.addColorStop(0, '#662C18');
      baseGrad.addColorStop(0.5, '#491C12');
      baseGrad.addColorStop(1, '#250F0C');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(cx - cupRadius, cy - cupRadius, cupRadius * 2, cupRadius * 2);

      // Swirling Golden Crema & Milk vortex arms
      const spiralArms = 4;
      for (let arm = 0; arm < spiralArms; arm++) {
        const offset = (arm * Math.PI * 2) / spiralArms;
        ctx.beginPath();
        for (let r = 5; r < cupRadius - 5; r += 2) {
          const theta = offset + r * 0.05 + t * (1 - r / cupRadius);
          const px = cx + Math.cos(theta) * r;
          const py = cy + Math.sin(theta) * r;
          if (r === 5) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const isMilk = arm % 2 === 0;
        ctx.strokeStyle = isMilk ? 'rgba(238, 221, 183, 0.75)' : 'rgba(204, 151, 94, 0.6)';
        ctx.lineWidth = isMilk ? 6 : 8;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Milk Pour Stream entering center
      const streamGrad = ctx.createLinearGradient(cx - 5, 0, cx + 5, 0);
      streamGrad.addColorStop(0, 'rgba(238, 221, 183, 0.95)');
      streamGrad.addColorStop(0.5, '#FFFFFF');
      streamGrad.addColorStop(1, 'rgba(238, 221, 183, 0.95)');

      ctx.fillStyle = streamGrad;
      ctx.beginPath();
      ctx.moveTo(cx - 5, 0);
      ctx.lineTo(cx + 5, 0);
      ctx.lineTo(cx + 3, cy);
      ctx.lineTo(cx - 3, cy);
      ctx.closePath();
      ctx.fill();

      // Central milk entry blossom
      const centerPulse = 12 + Math.sin(t * 3) * 3;
      const blossomGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, centerPulse);
      blossomGrad.addColorStop(0, '#FFFFFF');
      blossomGrad.addColorStop(0.6, '#EEDDB7');
      blossomGrad.addColorStop(1, 'rgba(223, 187, 135, 0)');

      ctx.fillStyle = blossomGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, centerPulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Ceramic cup lip
      ctx.strokeStyle = '#3A1810';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, cupRadius, 0, Math.PI * 2);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto overflow-hidden rounded-2xl border border-golden-caramel/30 bg-chocolate/60 backdrop-blur-md p-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-roasted-coffee/60 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-golden-caramel">
          <Droplet className="h-4 w-4 text-warm-crema" />
          <span>MICROFOAM EMULSION</span>
        </div>
        <div className="flex items-center gap-2 text-warm-crema">
          <Thermometer className="h-3.5 w-3.5 text-golden-caramel" />
          <span>{temperature.toFixed(1)}°C OPTIMAL</span>
        </div>
      </div>

      <div className="relative h-60 w-full overflow-hidden rounded-xl bg-[#170907] border border-roasted-coffee/40 flex items-center justify-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-warm-crema/10 blur-2xl rounded-full" />
        <canvas ref={canvasRef} className="relative z-10 w-full h-full" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px] text-warm-crema/80">
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Bubble Size</span>
          <span className="text-milk-foam font-semibold">&lt; 0.1mm</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Texture</span>
          <span className="text-milk-foam font-semibold">Liquid Velvet</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Sweetness</span>
          <span className="text-milk-foam font-semibold">Peak Lactose</span>
        </div>
      </div>
    </div>
  );
}
