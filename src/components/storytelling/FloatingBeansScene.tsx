'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Flame, Droplets } from 'lucide-react';

interface BeanParticle {
  x: number;
  y: number;
  z: number; // Depth layer factor: 0.3 (far bokeh) to 1.8 (close foreground)
  size: number;
  spriteIndex: number;
  vy: number;
  vx: number;
  angle: number;
  vAngle: number;
  tumble: number;
  vTumble: number;
  swayFreq: number;
  swayAmp: number;
  swayOffset: number;
  opacity: number;
}

export default function FloatingBeansScene() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spritesLoaded, setSpritesLoaded] = useState(false);

  // Scroll parallax for background photo
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    // Load the 4 photographic coffee bean sprites
    const spriteUrls = [
      '/images/scenes/bean-1.png',
      '/images/scenes/bean-2.png',
      '/images/scenes/bean-3.png',
      '/images/scenes/bean-4.png',
    ];

    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    spriteUrls.forEach((url, i) => {
      const img = new window.Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === spriteUrls.length) {
          setSpritesLoaded(true);
        }
      };
      images[i] = img;
    });

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const isMobile = width < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mouse coordinates for interactive fluid deflection
    let mouseX = -1000;
    let mouseY = -1000;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Particle pool setup: 3 depth planes (far bokeh, mid sharp, near cinematic)
    const particleCount = isMobile ? 24 : 46;
    const particles: BeanParticle[] = [];

    const createParticle = (initialY?: number): BeanParticle => {
      // 3 Depth distributions: 50% midground, 35% background, 15% foreground
      const rand = Math.random();
      let z: number;
      let opacity: number;
      let sizeScale: number;

      if (rand < 0.35) {
        // Far bokeh background
        z = 0.35 + Math.random() * 0.3;
        opacity = 0.45 + Math.random() * 0.25;
        sizeScale = 0.32 + Math.random() * 0.2;
      } else if (rand < 0.85) {
        // Midground sharp focus
        z = 0.75 + Math.random() * 0.35;
        opacity = 0.85 + Math.random() * 0.15;
        sizeScale = 0.55 + Math.random() * 0.25;
      } else {
        // Near cinematic foreground (large dramatic beans)
        z = 1.35 + Math.random() * 0.45;
        opacity = 0.95;
        sizeScale = 0.95 + Math.random() * 0.4;
      }

      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : Math.random() * height,
        z,
        size: sizeScale,
        spriteIndex: Math.floor(Math.random() * spriteUrls.length),
        vy: (0.45 + Math.random() * 0.45) * z, // Smooth slow-motion descent
        vx: (Math.random() - 0.5) * 0.25,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.012, // Gentle spin
        tumble: Math.random() * Math.PI * 2,
        vTumble: (Math.random() - 0.5) * 0.018, // 3D tumble flip
        swayFreq: 0.008 + Math.random() * 0.012,
        swayAmp: 0.3 + Math.random() * 0.45,
        swayOffset: Math.random() * Math.PI * 2,
        opacity,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(Math.random() * height));
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          isVisible = e.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let frame = 0;

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      frame++;
      ctx.clearRect(0, 0, width, height);

      // Sort beans by depth Z so far beans are drawn behind near beans
      particles.sort((a, b) => a.z - b.z);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          // Slow continuous descent
          p.y += p.vy;
          // Organic horizontal sway
          p.x += p.vx + Math.sin(frame * p.swayFreq + p.swayOffset) * p.swayAmp;
          // 3D rotation & tumble
          p.angle += p.vAngle;
          p.tumble += p.vTumble;

          // Mouse fluid deflection: beans gently move away when cursor nears
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pushRadius = 140 * p.z;

          if (dist < pushRadius && dist > 1) {
            const force = (pushRadius - dist) / pushRadius;
            p.x += (dx / dist) * force * 2.2 * p.z;
            p.y += (dy / dist) * force * 1.5 * p.z;
          }

          // Respawn at top when drifting below bottom
          if (p.y > height + 100) {
            particles[i] = createParticle(-80);
          }
          if (p.x < -80) p.x = width + 60;
          if (p.x > width + 80) p.x = -60;
        }

        const img = images[p.spriteIndex];
        if (!img || !img.complete || img.naturalWidth === 0) continue;

        // Draw Photographic 3D Bean Sprite
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        // 3D Perspective Foreshortening (tumbling around axis)
        const scaleX = Math.cos(p.tumble);
        ctx.scale(scaleX * p.size, p.size);

        // Depth Atmospheric Shadow
        ctx.shadowColor = 'rgba(18, 7, 5, 0.75)';
        ctx.shadowBlur = 14 * p.z;
        ctx.shadowOffsetY = 8 * p.z;
        ctx.globalAlpha = p.opacity;

        // Draw centered
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="storytelling"
      className="relative min-h-[90vh] w-full bg-espresso text-milk-foam overflow-hidden flex flex-col justify-between py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Background Lighting & Atmospheric Roasted Beans Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial warm glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[600px] bg-golden-caramel/10 blur-[170px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-[550px] h-[450px] bg-roasted-coffee/20 blur-[140px] rounded-full" />

        {/* Real Roasted Beans Photography with Parallax */}
        <motion.div
          style={{ y: photoY }}
          data-protected-asset="true"
          className="absolute inset-0 opacity-25 mix-blend-luminosity select-none pointer-events-none"
        >
          <Image
            src="/images/scenes/beans.jpg"
            alt="High-altitude single-origin roasted coffee beans macro texture"
            fill
            draggable={false}
            sizes="100vw"
            className="object-cover object-center scale-105 pointer-events-none select-none"
          />
          {/* Subtle vignette gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/70 to-espresso pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/80 pointer-events-none" />
        </motion.div>
      </div>

      {/* The Animated Photographic Coffee Beans Canvas (Full-bleed 3D Spatial Field) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none"
      />

      {/* Editorial Narrative Content */}
      <div className="relative z-20 max-w-4xl mx-auto text-center my-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-6 shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
          <span>ORIGIN &amp; ROAST • BOTANICAL TERROIR</span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-milk-foam font-normal tracking-tight leading-[1.08] mb-6"
        >
          Every Bean Has a Soul.{' '}
          <span className="italic text-warm-crema font-light block mt-2">
            Descending into Perfection.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-warm-crema/85 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Slow-roasted at high altitude above 1,850 meters. Sourced from heirloom Bourbon and Geisha varieties, each noble bean drifts in gentle suspension, releasing rich caramelized oils before meeting the extraction puck.
        </motion.p>
      </div>

      {/* Bottom Terroir Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-20 max-w-5xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-roasted-coffee/40 font-mono text-xs text-warm-crema/80"
      >
        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Flame className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Roast Calibration</span>
            <span className="text-milk-foam font-sans text-sm font-medium">Agtron 55 Medium-Dark</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Compass className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Terroir Elevation</span>
            <span className="text-milk-foam font-sans text-sm font-medium">1,850m - 2,100m Volcanic</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Droplets className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Bean Dynamics</span>
            <span className="text-milk-foam font-sans text-sm font-medium">Atmospheric Slow Drift</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
