'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Flame, Droplets } from 'lucide-react';

export default function FloatingBeansScene() {
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth cinematic parallax on the authentic photography
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.05]);

  return (
    <section
      ref={containerRef}
      id="storytelling"
      className="relative min-h-[85vh] w-full bg-espresso text-milk-foam overflow-hidden flex flex-col justify-between py-24 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Background Lighting & High-Resolution Macro Roasted Beans Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial warm glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-golden-caramel/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-roasted-coffee/20 blur-[130px] rounded-full" />

        {/* Real Roasted Beans Photography with Smooth Parallax */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          data-protected-asset="true"
          className="absolute inset-0 opacity-40 mix-blend-luminosity select-none pointer-events-none"
        >
          <Image
            src="/images/scenes/beans.jpg"
            alt="High-altitude single-origin roasted coffee beans macro texture"
            fill
            draggable={false}
            sizes="100vw"
            className="object-cover object-center pointer-events-none select-none"
          />
          {/* Subtle vignette gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/70 to-espresso pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/80 pointer-events-none" />
        </motion.div>
      </div>

      {/* Editorial Content */}
      <div className="relative z-20 max-w-4xl mx-auto text-center my-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-6"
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
            Crafted for Perfection.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-warm-crema/85 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12"
        >
          Slow-roasted at high altitude above 1,850 meters. Sourced from heirloom Bourbon and Geisha varieties, each batch undergoes precise thermal development to unlock delicate floral aromatics and deep caramelized oils.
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
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Aromatic Lipids</span>
            <span className="text-milk-foam font-sans text-sm font-medium">Dense Crema Precursors</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
