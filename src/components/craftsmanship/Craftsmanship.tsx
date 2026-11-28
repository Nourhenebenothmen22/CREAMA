'use client';

import { Award, ShieldCheck, Flame } from 'lucide-react';
import Image from 'next/image';

export default function Craftsmanship() {
  const pillars = [
    {
      icon: Flame,
      title: 'Precision Roasting Curves',
      description:
        'Small-batch drum roasting monitored in real-time with optical infrared probes. We arrest caramelization at precisely 208.5°C to preserve sparkling floral aromatics while building profound dark-chocolate base notes.',
      stat: '208.5°C',
      statLabel: 'Peak Drop Temp',
    },
    {
      icon: ShieldCheck,
      title: 'Volcanic Soil Terroirs',
      description:
        'Sourced exclusively from single-estate micro-lots above 1,800 meters in Ethiopia, Colombia, and Guatemala. Extreme diurnal temperature swings slow cherry maturation, concentrating complex sugars and organic acids.',
      stat: '1,850m+',
      statLabel: 'High Altitude',
    },
    {
      icon: Award,
      title: 'The Crema Emulsion Standard',
      description:
        'Our extractions are calibrated to produce a persistent, micro-aerated tiger-striped crema that shields delicate aromatic volatile compounds from oxidation for up to 12 minutes.',
      stat: '9.2 Bar',
      statLabel: 'Stable Pressure',
    },
  ];

  return (
    <section
      id="craftsmanship"
      className="relative min-h-screen w-full bg-espresso text-milk-foam py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-golden-caramel/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div
              data-protected-asset="true"
              className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden border border-golden-caramel/30 shadow-2xl select-none"
            >
              <Image
                src="/images/scenes/extraction.jpg"
                alt="High-precision bottomless portafilter extracting dense golden tiger crema at 9.2 bars"
                fill
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover pointer-events-none select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/30 pointer-events-none" />

              {/* Protective Shield */}
              <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none select-none" />
              
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-espresso/80 border border-golden-caramel/30 p-5 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-widest text-golden-caramel block mb-1">
                  Artisanal Standard
                </span>
                <p className="font-serif text-lg text-milk-foam italic">
                  &ldquo;Perfection is not when there is nothing left to add, but when every variable is in absolute harmony.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Pillars of Excellence */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4 self-start">
              <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
              <span>THE CREMA HERITAGE</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight mb-6">
              The Science of{' '}
              <span className="italic text-warm-crema font-light">Artisanal Extraction.</span>
            </h2>

            <p className="text-warm-crema/85 font-light text-sm sm:text-base leading-relaxed mb-10 max-w-xl">
              Behind every cup is an exacting symphony of thermodynamics, fluid dynamics, and biological terroir. We treat coffee not as a commodity, but as a culinary art form.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-2xl border border-roasted-coffee/60 bg-chocolate/30 p-6 transition-all duration-300 hover:border-golden-caramel/60 hover:bg-chocolate/60"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-espresso border border-golden-caramel/30 text-golden-caramel mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-serif text-lg text-milk-foam mb-2 font-medium">
                        {pillar.title}
                      </h3>
                      <p className="text-warm-crema/85 text-xs sm:text-sm font-light leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="border-t border-roasted-coffee/40 pt-4 mt-6">
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-milk-foam block">
                        {pillar.stat}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-golden-caramel">
                        {pillar.statLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
