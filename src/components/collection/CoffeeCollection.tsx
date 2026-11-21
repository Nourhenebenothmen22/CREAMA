'use client';

import { useState } from 'react';
import { COFFEE_COLLECTION } from '@/data/coffeeCatalog';
import { CoffeeCategory, CoffeeItem } from '@/types/coffee';
import CoffeeCard from './CoffeeCard';
import CoffeeDetailModal from './CoffeeDetailModal';
import CremaAromaCanvas from './CremaAromaCanvas';
import { Sparkles, Info } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function CoffeeCollection() {
  const [selectedCategory, setSelectedCategory] = useState<CoffeeCategory>('all');
  const [selectedCoffee, setSelectedCoffee] = useState<CoffeeItem | null>(null);

  const categories: { label: string; value: CoffeeCategory }[] = [
    { label: 'All Curations', value: 'all' },
    { label: 'Espresso-based', value: 'espresso' },
    { label: 'Milk-based', value: 'milk' },
    { label: 'Iced Coffee', value: 'iced' },
    { label: 'Specialty Coffee', value: 'specialty' },
  ];

  const filteredCoffees =
    selectedCategory === 'all'
      ? COFFEE_COLLECTION
      : COFFEE_COLLECTION.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="collection"
      className="relative min-h-screen w-full bg-espresso text-milk-foam py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Background Ambience & Rising Crema Aroma Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-roasted-coffee/15 blur-[180px] rounded-full" />
        <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-golden-caramel/10 blur-[150px] rounded-full" />
      </div>
      <CremaAromaCanvas />

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-roasted-coffee/40 pb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4">
              <Sparkles className="h-3 w-3" />
              <span>THE CREMA ARCHIVE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight">
              Explore Our{' '}
              <span className="italic text-warm-crema font-light">Coffee Collection.</span>
            </h2>
            <p className="mt-3 text-warm-crema/80 font-light max-w-xl text-sm sm:text-base">
              Twelve bespoke interpretations of coffee craftsmanship. Select any cup to inspect origin notes, brewing parameters, and preparation stages.
            </p>
          </div>

          {/* Pricing Disclaimer Pill */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-burnt-caramel/40 bg-chocolate/50 p-4 max-w-sm font-mono text-xs text-warm-crema/80 backdrop-blur-sm">
            <Info className="h-5 w-5 text-golden-caramel flex-shrink-0" />
            <span>
              Prices presented in <strong>TND</strong> are illustrative demo values configured in the central catalog.
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12" role="tablist" aria-label="Coffee categories">
          {categories.map((cat) => {
            const count =
              cat.value === 'all'
                ? COFFEE_COLLECTION.length
                : COFFEE_COLLECTION.filter((c) => c.category === cat.value).length;
            const isSelected = selectedCategory === cat.value;

            return (
              <button
                key={cat.value}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.value)}
                data-magnetic="true"
                className={`relative flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                  isSelected
                    ? 'border-golden-caramel bg-gradient-to-r from-burnt-caramel/80 to-golden-caramel/80 text-espresso font-bold shadow-[0_0_20px_rgba(204,151,94,0.3)]'
                    : 'border-roasted-coffee/50 bg-chocolate/30 text-warm-crema hover:border-golden-caramel/60 hover:bg-chocolate/60 hover:text-milk-foam'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    isSelected ? 'bg-espresso text-warm-crema' : 'bg-espresso/60 text-golden-caramel'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Coffee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCoffees.map((coffee) => (
              <CoffeeCard
                key={coffee.id}
                coffee={coffee}
                onSelect={(c) => setSelectedCoffee(c)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Coffee Detail Modal */}
      <CoffeeDetailModal
        coffee={selectedCoffee}
        onClose={() => setSelectedCoffee(null)}
      />
    </section>
  );
}
