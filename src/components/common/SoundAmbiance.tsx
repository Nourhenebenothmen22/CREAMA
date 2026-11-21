'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundAmbiance() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleSound = () => {
    if (!isPlaying) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = audioCtxRef.current || new AudioCtx();
        audioCtxRef.current = ctx;

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        // Create warm ambient sound via filtered noise
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          output[i] *= 0.035; // gentle baseline
          b6 = white * 0.115926;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // Warm Low-pass filter (simulates cozy acoustic roastery room)
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(320, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 2);

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        whiteNoise.start(0);
        gainNodeRef.current = gainNode;
        setIsPlaying(true);
      } catch (err) {
        console.warn('Audio synthesis not permitted without explicit gesture:', err);
      }
    } else {
      if (gainNodeRef.current && audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        gainNodeRef.current.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        setTimeout(() => {
          if (audioCtxRef.current) {
            audioCtxRef.current.suspend();
          }
          setIsPlaying(false);
        }, 800);
      } else {
        setIsPlaying(false);
      }
    }
  };

  return (
    <button
      onClick={toggleSound}
      data-magnetic="true"
      aria-label={isPlaying ? 'Mute ambient coffeehouse soundscape' : 'Play ambient coffeehouse soundscape'}
      className="group relative flex items-center gap-2.5 rounded-full border border-golden-caramel/30 bg-espresso/80 px-4 py-2 text-xs uppercase tracking-widest text-warm-crema backdrop-blur-md transition-all duration-300 hover:border-golden-caramel hover:bg-chocolate/90 hover:text-milk-foam focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
    >
      <span className="relative flex h-2 w-2 items-center justify-center">
        {isPlaying && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-golden-caramel opacity-75" />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
            isPlaying ? 'bg-golden-caramel' : 'bg-warm-crema/40'
          }`}
        />
      </span>

      {isPlaying ? (
        <Volume2 className="h-3.5 w-3.5 text-golden-caramel transition-transform group-hover:scale-110" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-warm-crema/60 transition-transform group-hover:scale-110" />
      )}

      <span className="hidden font-mono text-[10px] tracking-[0.2em] md:inline">
        {isPlaying ? 'Ambiance On' : 'Roastery Audio'}
      </span>
    </button>
  );
}
