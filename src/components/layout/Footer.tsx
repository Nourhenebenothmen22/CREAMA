'use client';

import { useState } from 'react';
import { ArrowUp, Coffee, Mail, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#1A0A08] text-milk-foam border-t border-roasted-coffee/40 pt-20 pb-12 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-roasted-coffee/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 border-b border-roasted-coffee/40">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel block mb-2">
              The Climax of Coffee
            </span>
            <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-milk-foam font-normal max-w-2xl leading-[1.1]">
              &ldquo;In Pursuit of the Flawless Emulsion.{' '}
              <span className="italic text-warm-crema font-light block">Every Variable in Absolute Harmony.&rdquo;</span>
            </p>
          </div>

          <button
            onClick={scrollToTop}
            data-magnetic="true"
            aria-label="Scroll to top of experience"
            className="group flex h-14 w-14 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-golden-caramel transition-all duration-300 hover:scale-110 hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso self-start md:self-end"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Links & Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-roasted-coffee/40">
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-golden-caramel">
                <Coffee className="h-4 w-4" />
              </div>
              <span className="font-serif text-xl tracking-[0.2em] font-bold text-milk-foam">
                CREMA
              </span>
            </div>
            <p className="text-warm-crema/80 text-xs sm:text-sm font-light leading-relaxed mb-4">
              An extraordinary sensory journey celebrating single-origin terroirs, thermodynamic roasting curves, and pristine 9-bar extraction.
            </p>
            <span className="font-mono text-[11px] text-golden-caramel tracking-wider uppercase block">
              Every Drop Tells a Story.
            </span>
          </div>

          {/* Atelier Hours */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-golden-caramel block mb-4">
              Atelier & Roastery
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs text-warm-crema/80">
              <li className="flex justify-between border-b border-roasted-coffee/30 pb-1.5">
                <span>Monday – Friday</span>
                <span className="text-milk-foam">07:30 – 19:30</span>
              </li>
              <li className="flex justify-between border-b border-roasted-coffee/30 pb-1.5">
                <span>Saturday</span>
                <span className="text-milk-foam">08:00 – 20:00</span>
              </li>
              <li className="flex justify-between border-b border-roasted-coffee/30 pb-1.5">
                <span>Sunday</span>
                <span className="text-milk-foam">08:30 – 18:00</span>
              </li>
              <li className="pt-2 text-[11px] text-warm-crema/60">
                Sensory cupping sessions every Thursday at 17:00.
              </li>
            </ul>
          </div>

          {/* Location & Terroirs */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-golden-caramel block mb-4">
              Origin Micro-Lots
            </span>
            <ul className="flex flex-col gap-2 text-xs text-warm-crema/80 font-light">
              <li className="hover:text-milk-foam transition-colors">
                • Yirgacheffe, Ethiopia (Natural Heirloom)
              </li>
              <li className="hover:text-milk-foam transition-colors">
                • Tarrazú, Costa Rica (Honey Caturra)
              </li>
              <li className="hover:text-milk-foam transition-colors">
                • Huila, Colombia (Washed Geisha)
              </li>
              <li className="hover:text-milk-foam transition-colors">
                • Nyeri Hill, Kenya (SL28 &amp; SL34)
              </li>
              <li className="hover:text-milk-foam transition-colors">
                • Cerrado Mineiro, Brazil (Yellow Bourbon)
              </li>
            </ul>
          </div>

          {/* Sensory Circle Subscription */}
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-golden-caramel block mb-4">
              Sensory Dispatch
            </span>
            <p className="text-warm-crema/80 text-xs font-light mb-4">
              Receive seasonal harvest announcements, roasting curve notes, and invitations to private cupping events.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="barista@crema.coffee"
                  required
                  aria-label="Email for sensory dispatch newsletter"
                  className="w-full rounded-full border border-roasted-coffee bg-espresso/80 px-4 py-2.5 font-mono text-xs text-milk-foam placeholder:text-warm-crema/40 focus:border-golden-caramel focus:outline-none focus:ring-1 focus:ring-golden-caramel"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-golden-caramel text-espresso hover:bg-warm-crema transition-colors"
                >
                  {isSubscribed ? <Check className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
                </button>
              </div>
              {isSubscribed && (
                <span className="font-mono text-[10px] text-emerald-400">
                  Welcome to the Sensory Circle.
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Designer Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-warm-crema/70 border-t border-roasted-coffee/30 mt-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} CREMA. All rights reserved.</p>
            <span className="hidden sm:inline text-roasted-coffee/80">•</span>
            <p className="text-golden-caramel tracking-wider">
              Designed by <span className="text-milk-foam font-medium">Nourhene Ben Othmen</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('crema:replay-intro'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-warm-crema/75 hover:text-golden-caramel transition-colors underline-offset-4 hover:underline"
            >
              Replay Intro Experience
            </button>
            <span className="hidden sm:inline text-roasted-coffee/80">•</span>
            <p className="text-center sm:text-right text-warm-crema/75">
              Artisanal Roastery &amp; Sensory Atelier
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
