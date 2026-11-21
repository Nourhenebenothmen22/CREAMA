'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { Clock, ArrowUpRight, Sparkles } from 'lucide-react';

interface CoffeeCardProps {
  coffee: CoffeeItem;
  onSelect: (coffee: CoffeeItem) => void;
}

export default function CoffeeCard({ coffee, onSelect }: CoffeeCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-roasted-coffee/40 bg-chocolate/30 p-5 transition-all duration-500 hover:border-golden-caramel/70 hover:bg-chocolate/60 hover:shadow-[0_20px_40px_-15px_rgba(18,7,5,0.8)] backdrop-blur-sm"
    >
      <div>
        {/* Top Image Composition */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-roasted-coffee/50 bg-espresso">
          <Image
            src={coffee.image}
            alt={coffee.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-80" />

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
          <p className="text-warm-crema/80 text-xs sm:text-sm font-light leading-relaxed mt-2 line-clamp-2">
            {coffee.description}
          </p>
        </div>
      </div>

      {/* Footer & Interactive CTA */}
      <div className="mt-6 border-t border-roasted-coffee/30 pt-4 flex items-center justify-between">
        <div>
          <span className="block font-mono text-[9px] uppercase tracking-wider text-warm-crema/60">Demo Price</span>
          <span className="font-serif text-xl font-semibold text-milk-foam">
            {coffee.priceTND.toFixed(1)} <span className="text-xs font-normal text-warm-crema">TND</span>
          </span>
        </div>

        <button
          onClick={() => onSelect(coffee)}
          data-magnetic="true"
          className="group/btn inline-flex items-center gap-1.5 rounded-full border border-golden-caramel/40 bg-espresso/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-warm-crema transition-all duration-300 hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
        >
          <span>Inspect</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
