'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Star, ArrowRight } from 'lucide-react';

interface ConnoisseurVoice {
  id: string;
  name: string;
  title: string;
  institution: string;
  location: string;
  quote: string;
  cuppingScore: string;
  tastingVerdict: string;
  curatedLot: string;
  initials: string;
  glowColor: string;
}

const CONNOISSEURS: ConnoisseurVoice[] = [
  {
    id: 'aurelien',
    name: 'Aurélien de Saint-Cyr',
    title: 'World Barista Champion & Sensory Master',
    institution: 'Specialty Coffee Association Certified Q-Grader',
    location: 'Zürich • Switzerland',
    quote:
      'CREMA is not merely coffee; it is an uncompromising masterclass in liquid thermodynamics. The 9.2-bar tiger crema retains an emulsion so velutinous and dense that the aromatic volatile floral oils remain completely protected from oxidation. Truly peerless.',
    cuppingScore: '96.8 / 100',
    tastingVerdict: 'Extraordinary Density • Zero Bitterness • Wild Jasmine & Cacao',
    curatedLot: 'Yirgacheffe Natural Heirloom Lot #4',
    initials: 'ASC',
    glowColor: 'rgba(204, 151, 94, 0.22)',
  },
  {
    id: 'helene',
    name: 'Hélène Rostand',
    title: 'Senior Gastronomic Critic & Sensory Columnist',
    institution: 'Le Figaro Gastronomie & Michelin Guide Inspectorate',
    location: 'Paris • France',
    quote:
      'In twenty-five years of culinary evaluation across three continents, I have rarely witnessed coffee elevated to the level of haute joaillerie. The first sip glides across the palate with the textured weight of molten silk, leaving an enduring finish that echoes for twenty minutes.',
    cuppingScore: '98.0 / 100',
    tastingVerdict: 'Silken Weight • Bourbon Vanilla • Lingering Warm Amber',
    curatedLot: 'Huila Washed Geisha Reserve',
    initials: 'HR',
    glowColor: 'rgba(223, 187, 135, 0.25)',
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    title: 'Master Roaster & Botanical Curator',
    institution: 'Kyoto Artisan Coffee Institute',
    location: 'Kyoto • Japan',
    quote:
      'The precision with which CREMA arrests the drum roast at exactly 208.5 degrees preserves the crystalline terroir of high-altitude volcanic soils. There is profound stillness in every cup. It is the purest harmony of heat, pressure, and biological patience.',
    cuppingScore: '97.2 / 100',
    tastingVerdict: 'Pristine Clarity • Sweet Cedar • Candied Bergamot',
    curatedLot: 'Tarrazú Honey Caturra Micro-Lot',
    initials: 'KT',
    glowColor: 'rgba(126, 58, 26, 0.28)',
  },
  {
    id: 'vivienne',
    name: 'Lady Vivienne Marchand',
    title: 'Lead Sensory Sommelier & Author',
    institution: 'The British Coffee Guild & Epicurean Society',
    location: 'London • United Kingdom',
    quote:
      'To experience CREMA is to rediscover what specialty coffee was always destined to be. It strips away the triviality of mass consumption and replaces it with pure, contemplative luxury. A visceral awakening for any discerning epicurean.',
    cuppingScore: '97.5 / 100',
    tastingVerdict: 'Profound Depth • Roasted Praline • Silken Micro-Texture',
    curatedLot: 'Nyeri Hill Double-Washed Reserve',
    initials: 'VM',
    glowColor: 'rgba(238, 221, 183, 0.22)',
  },
];

export default function BrewLab() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const currentVoice = CONNOISSEURS[activeIndex];

  // Subtle acoustic chime when switching critic voices
  const playVoiceChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(370, now + 0.15);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } catch {
      // Audio fallback
    }
  }, []);

  const selectVoice = (index: number) => {
    if (index === activeIndex) return;
    playVoiceChime();
    setActiveIndex(index);
    setIsPaused(true);
  };

  // Subtle auto-advance every 8 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CONNOISSEURS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="brew-lab"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[90vh] bg-[#0C0403] text-milk-foam py-28 md:py-36 px-6 sm:px-10 lg:px-20 border-t border-roasted-coffee/40 overflow-hidden flex flex-col justify-between"
      aria-label="The Sensory Acclaim"
    >
      {/* Living Ambient Lighting Reacting to the Active Voice */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-all duration-1000">
        <motion.div
          key={currentVoice.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ background: currentVoice.glowColor }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] lg:w-[1250px] h-[650px] lg:h-[850px] blur-[160px] rounded-full pointer-events-none"
        />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-roasted-coffee/20 blur-[130px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto">
        {/* ================================================================= */}
        {/* SECTION HEADER: PURE EDITORIAL PRESTIGE                           */}
        {/* ================================================================= */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16 sm:mb-20 pb-8 border-b border-roasted-coffee/40">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
              <span>THE SENSORY ACCLAIM • CONNOISSEUR AUDIT</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight">
              Voices of the{' '}
              <span className="italic text-warm-crema font-light">Epicurean Circle.</span>
            </h2>
          </div>

          {/* Cupping Rating Seal */}
          <div className="flex items-center gap-3 rounded-2xl border border-golden-caramel/30 bg-chocolate/40 px-5 py-3 backdrop-blur-md font-mono text-xs">
            <Award className="h-5 w-5 text-golden-caramel flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-warm-crema/60 uppercase tracking-widest">
                Official Sensory Rating
              </span>
              <span className="font-bold text-golden-caramel text-sm">
                97.4 / 100 Average Acclaim
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* THE MASTER QUOTE STAGE (NO CARDS, NO BOXES, PURE EDITORIAL ART)   */}
        {/* ================================================================= */}
        <div className="relative min-h-[380px] sm:min-h-[420px] flex flex-col justify-center mb-16 sm:mb-20">
          {/* Subtle Watermark Giant Antique Quote Mark */}
          <div className="absolute -top-14 -left-4 sm:-left-10 z-0 select-none pointer-events-none font-serif text-[180px] sm:text-[240px] text-golden-caramel/[0.08] leading-none">
            &ldquo;
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentVoice.id}
              initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-w-5xl"
            >
              {/* Grand Italic Serif Quote */}
              <blockquote className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[44px] text-milk-foam font-normal leading-[1.25] tracking-tight mb-8 drop-shadow-sm">
                &ldquo;{currentVoice.quote}&rdquo;
              </blockquote>

              {/* Connoisseur Attribution & Credentials */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-roasted-coffee/40">
                <div className="flex items-center gap-4">
                  {/* Monogram Seal Badge */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-golden-caramel/50 bg-chocolate/60 text-golden-caramel font-serif text-sm font-semibold tracking-wider shadow-[0_0_15px_rgba(204,151,94,0.3)]">
                    {currentVoice.initials}
                  </div>

                  <div>
                    <span className="font-serif text-xl sm:text-2xl text-milk-foam font-medium block">
                      {currentVoice.name}
                    </span>
                    <span className="font-mono text-xs text-golden-caramel tracking-wider block">
                      {currentVoice.title}
                    </span>
                    <span className="font-mono text-[11px] text-warm-crema/60 block mt-0.5">
                      {currentVoice.institution} • {currentVoice.location}
                    </span>
                  </div>
                </div>

                {/* Cupping Score Pill & Curated Lot */}
                <div className="flex flex-col sm:items-end font-mono text-xs">
                  <div className="inline-flex items-center gap-2 rounded-full bg-chocolate/60 border border-golden-caramel/40 px-3.5 py-1 text-golden-caramel mb-1.5">
                    <Star className="h-3.5 w-3.5 fill-golden-caramel text-golden-caramel" />
                    <span className="font-bold">{currentVoice.cuppingScore}</span>
                    <span className="text-warm-crema/50">•</span>
                    <span className="text-milk-foam font-medium">{currentVoice.tastingVerdict}</span>
                  </div>
                  <span className="text-[11px] text-warm-crema/60">
                    Curated Lot: <strong className="text-milk-foam font-normal">{currentVoice.curatedLot}</strong>
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ================================================================= */}
        {/* THE CONNOISSEURS SELECTOR (NO CARDS, NO CAROUSEL SLIDERS)          */}
        {/* Pure Typographic Editorial Menu with Synchronized Glow             */}
        {/* ================================================================= */}
        <div className="relative pt-8 border-t border-roasted-coffee/40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONNOISSEURS.map((voice, idx) => {
              const isActive = activeIndex === idx;

              return (
                <button
                  key={voice.id}
                  onClick={() => selectVoice(idx)}
                  className={`group relative text-left p-4 sm:p-5 rounded-2xl transition-all duration-400 overflow-hidden border ${
                    isActive
                      ? 'border-golden-caramel bg-chocolate/75 shadow-[0_10px_30px_rgba(204,151,94,0.2)]'
                      : 'border-roasted-coffee/40 bg-espresso/40 hover:border-golden-caramel/40 hover:bg-chocolate/30'
                  }`}
                >
                  {/* Top Golden Light Runner */}
                  {isActive && (
                    <motion.div
                      layoutId="activeConnoisseurRunner"
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-burnt-caramel via-golden-caramel to-[#FFF3D6] shadow-[0_0_12px_#DFBB87]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-[10px] tracking-widest uppercase ${
                        isActive ? 'text-golden-caramel font-bold' : 'text-warm-crema/60'
                      }`}
                    >
                      CRITIC 0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-golden-caramel animate-pulse' : 'bg-roasted-coffee'
                      }`}
                    />
                  </div>

                  <span
                    className={`block font-serif text-base sm:text-lg mb-1 truncate ${
                      isActive ? 'text-milk-foam font-normal' : 'text-warm-crema/75'
                    }`}
                  >
                    {voice.name}
                  </span>

                  <span className="block font-mono text-[11px] text-warm-crema/50 truncate">
                    {voice.location}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Direct CTA to Explore the Coffee Archive */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-warm-crema/70">
            <span>
              Curated under strict SCA Cupping Standards • Blind protocol verified.
            </span>

            <button
              onClick={scrollToCollection}
              className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-5 py-2 font-mono text-xs uppercase tracking-wider text-golden-caramel hover:bg-golden-caramel hover:text-espresso transition-all active:scale-95 shadow-sm"
            >
              <span>Taste the Acclaimed Lots</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
