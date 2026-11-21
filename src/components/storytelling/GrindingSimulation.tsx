'use client';

import { useEffect, useRef, useState } from 'react';
import { Cog, Zap } from 'lucide-react';

export default function GrindingSimulation() {
  const [rpm, setRpm] = useState(1400);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 360);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 280);

    // Burr rotation angle
    let angle = 0;

    // Dispersed ground coffee particles
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }
    const particles: Particle[] = [];
    const colors = ['#250F0C', '#491C12', '#662C18', '#914B25', '#B16E3B'];

    const spawnParticle = () => {
      const pAngle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 1;
      return {
        x: width * 0.5 + Math.cos(pAngle) * 35,
        y: height * 0.45 + Math.sin(pAngle) * 35,
        vx: Math.cos(pAngle) * speed,
        vy: Math.sin(pAngle) * speed + 1.5,
        size: Math.random() * 2.5 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
      };
    };

    for (let i = 0; i < 60; i++) {
      particles.push(spawnParticle());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.05;

      // Draw Outer Grinding Chamber
      const cx = width * 0.5;
      const cy = height * 0.45;
      const burrRadius = 65;

      // Outer stationary ring burr teeth
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = '#491C12';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(0, 0, burrRadius + 8, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating Inner Cone Burr
      ctx.rotate(angle);
      const teethCount = 18;
      for (let i = 0; i < teethCount; i++) {
        const toothAngle = (i * Math.PI * 2) / teethCount;
        ctx.fillStyle = i % 2 === 0 ? '#B16E3B' : '#CC975E';
        ctx.beginPath();
        ctx.moveTo(Math.cos(toothAngle) * (burrRadius - 16), Math.sin(toothAngle) * (burrRadius - 16));
        ctx.lineTo(Math.cos(toothAngle + 0.15) * burrRadius, Math.sin(toothAngle + 0.15) * burrRadius);
        ctx.lineTo(Math.cos(toothAngle - 0.15) * burrRadius, Math.sin(toothAngle - 0.15) * burrRadius);
        ctx.closePath();
        ctx.fill();
      }

      // Center Burr Axis Core
      ctx.fillStyle = '#250F0C';
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#DFBB87';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Ground Coffee Particles cascading down into chute
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.012;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.alpha <= 0 || p.y > height) {
          particles[i] = spawnParticle();
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="relative w-full max-w-sm mx-auto overflow-hidden rounded-2xl border border-golden-caramel/30 bg-chocolate/60 backdrop-blur-md p-6 shadow-2xl">
      <div className="flex items-center justify-between border-b border-roasted-coffee/60 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-golden-caramel">
          <Cog className="h-4 w-4 animate-spin text-golden-caramel" />
          <span>83MM TITANIUM BURRS</span>
        </div>
        <div className="flex items-center gap-2 text-warm-crema">
          <span>{rpm} RPM</span>
          <Zap className="h-3.5 w-3.5 text-amber-400" />
        </div>
      </div>

      <div className="relative h-60 w-full overflow-hidden rounded-xl bg-[#170907] border border-roasted-coffee/40 flex items-center justify-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-burnt-caramel/10 blur-2xl rounded-full" />
        <canvas ref={canvasRef} className="relative z-10 w-full h-full" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px] text-warm-crema/80">
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Target Size</span>
          <span className="text-milk-foam font-semibold">280µm</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Uniformity</span>
          <span className="text-milk-foam font-semibold">96.8%</span>
        </div>
        <div className="rounded-lg bg-espresso/60 p-2 border border-roasted-coffee/30">
          <span className="block text-[9px] uppercase tracking-wider text-golden-caramel">Retention</span>
          <span className="text-milk-foam font-semibold">&lt; 0.05g</span>
        </div>
      </div>
    </div>
  );
}
