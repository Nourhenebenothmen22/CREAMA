'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { Clock, ArrowUpRight } from 'lucide-react';

interface CoffeeCardProps {
  coffee: CoffeeItem;
  onSelect: (coffee: CoffeeItem) => void;
}

export default function CoffeeCard({ coffee, onSelect }: CoffeeCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for smooth 3D tilt
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Map mouse position [0, 1] to tilt angles [-6, 6] deg
  const rotateX = useTransform(smoothMouseY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.article
        ref={cardRef}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-roasted-coffee/40 bg-chocolate/35 p-5 transition-colors duration-300 hover:border-golden-caramel/70 hover:bg-chocolate/60 hover:shadow-[0_20px_40px_-15px_rgba(18,7,5,0.8)] backdrop-blur-sm cursor-pointer"
        onClick={() => onSelect(coffee)}
      >
        {/* Dynamic 3D Specular Sheen following cursor */}
        {isHovered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 opacity-20"
            style={{
              background: `radial-gradient(circle at ${(mouseX.get() * 100).toFixed(0)}% ${(mouseY.get() * 100).toFixed(0)}%, rgba(223, 187, 135, 0.6) 0%, transparent 60%)`,
            }}
          />
        )}

        <div>
          {/* Top Image Composition with Visual Protection */}
          <div
            data-protected-asset="true"
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-roasted-coffee/50 bg-espresso select-none"
          >
            <Image
              src={coffee.image}
              alt={`Artisanal ${coffee.name} served in luxury porcelain`}
              fill
              draggable={false}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-108 pointer-events-none select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-80 pointer-events-none" />

            {/* Protective Invisible Shield */}
            <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none select-none" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="rounded-full bg-espresso/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-golden-caramel border border-golden-caramel/30 backdrop-blur-sm">
                {coffee.category}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-warm-crema">
              <span className="flex items-center gap-1 bg-espresso/80 px-2 py-0.5 rounded border border-roasted-coffee/60">
                <Clock className="h-3 w-3 text-golden-caramel" />
                {coffee.prepTime}
              </span>
              <span className="bg-espresso/80 px-2 py-0.5 rounded border border-roasted-coffee/60 text-golden-caramel">
                ~{coffee.caffeineMg}mg
              </span>
            </div>
          </div>

          {/* Text Content */}
          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-golden-caramel">
              {coffee.subtitle}
            </p>
            <h3 className="font-serif text-2xl text-milk-foam mt-1 font-medium transition-colors group-hover:text-warm-crema">
              {coffee.name}
            </h3>
            <p className="text-warm-crema/85 text-xs sm:text-sm font-light leading-relaxed mt-2 line-clamp-2">
              {coffee.description}
            </p>

            {/* Interactive Liquid Architecture Micro-Bar */}
            <div className="mt-4 pt-3 border-t border-roasted-coffee/30">
              <div className="flex items-center justify-between text-[10px] font-mono text-warm-crema/80 mb-1.5">
                <span className="flex items-center gap-1.5 text-golden-caramel">
                  <span className="h-1 w-1 rounded-full bg-golden-caramel animate-pulse" />
                  <span>Ratio: {coffee.ratio}</span>
                </span>
                <span className="text-warm-crema/75">{coffee.temperature}</span>
              </div>
              {/* Smooth multi-layer liquid bar */}
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/60">
                {coffee.composition.espresso > 0 && (
                  <div
                    style={{ width: `${coffee.composition.espresso}%` }}
                    className="bg-[#662C18] h-full transition-all duration-500"
                    title={`Espresso: ${coffee.composition.espresso}%`}
                  />
                )}
                {coffee.composition.steamedMilk && (
                  <div
                    style={{ width: `${coffee.composition.steamedMilk}%` }}
                    className="bg-[#DFBB87] h-full transition-all duration-500"
                    title={`Steamed Milk: ${coffee.composition.steamedMilk}%`}
                  />
                )}
                {coffee.composition.milkFoam && (
                  <div
                    style={{ width: `${coffee.composition.milkFoam}%` }}
                    className="bg-[#EEDDB7] h-full transition-all duration-500"
                    title={`Microfoam: ${coffee.composition.milkFoam}%`}
                  />
                )}
                {coffee.composition.hotWater && (
                  <div
                    style={{ width: `${coffee.composition.hotWater}%` }}
                    className="bg-[#914B25] h-full transition-all duration-500"
                    title={`Spring Water: ${coffee.composition.hotWater}%`}
                  />
                )}
                {coffee.composition.chocolate && (
                  <div
                    style={{ width: `${coffee.composition.chocolate}%` }}
                    className="bg-[#491C12] h-full transition-all duration-500"
                    title={`Chocolate: ${coffee.composition.chocolate}%`}
                  />
                )}
                {coffee.composition.iceCream && (
                  <div
                    style={{ width: `${coffee.composition.iceCream}%` }}
                    className="bg-[#EEDDB7] h-full transition-all duration-500"
                    title={`Gelato: ${coffee.composition.iceCream}%`}
                  />
                )}
                {coffee.composition.coldMilk && (
                  <div
                    style={{ width: `${coffee.composition.coldMilk}%` }}
                    className="bg-[#EEDDB7] h-full transition-all duration-500"
                    title={`Cold Milk: ${coffee.composition.coldMilk}%`}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer & Interactive CTA */}
        <div className="mt-6 border-t border-roasted-coffee/30 pt-4 flex items-center justify-between">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-warm-crema/75">Atelier Curation</span>
            <span className="font-serif text-xl font-semibold text-milk-foam">
              {coffee.priceTND.toFixed(1)} <span className="text-xs font-normal text-warm-crema">TND</span>
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(coffee);
            }}
            data-magnetic="true"
            aria-label={`Inspect ${coffee.name} extraction details`}
            className="group/btn inline-flex items-center gap-1.5 rounded-full border border-golden-caramel/40 bg-espresso/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-warm-crema transition-all duration-300 hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </motion.article>
    </div>
  );
}
