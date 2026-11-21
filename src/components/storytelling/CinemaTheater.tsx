'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, Box, Film, RotateCcw, FastForward } from 'lucide-react';
import CinematicCoffee3D from './CinematicCoffee3D';

interface CinemaTheaterProps {
  activeSceneIndex: number;
  onSceneChange: (index: number) => void;
}

// Chapter timestamps in coffee-cinematic-1.mp4 (duration: ~104.8s)
const CHAPTER_TIMESTAMPS = [
  { sceneIndex: 0, time: 0, title: 'The Beans', label: 'Origin Harvesting & Roast Selection' },
  { sceneIndex: 1, time: 18, title: 'The Grinding', label: 'Titanium Burr Friction & Particle Dispersal' },
  { sceneIndex: 2, time: 36, title: 'The Extraction', label: '9-Bar Hydrostatic Espresso Cascade' },
  { sceneIndex: 3, time: 54, title: 'The Milk', label: 'Thermodynamic Microfoam Emulsification' },
  { sceneIndex: 4, time: 72, title: 'Latte Art', label: 'Fluid Shear & Contrast Geometry' },
  { sceneIndex: 5, time: 88, title: 'The Perfect Cup', label: 'Velvety Crema Climax & Presentation' },
];

export default function CinemaTheater({ activeSceneIndex, onSceneChange }: CinemaTheaterProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const theaterRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [viewMode, setViewMode] = useState<'video' | '3d'>('video');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(104.8);
  const [speed, setSpeed] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync video time when activeSceneIndex changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const targetChapter = CHAPTER_TIMESTAMPS[activeSceneIndex];
    if (targetChapter && Math.abs(video.currentTime - targetChapter.time) > 2.5) {
      video.currentTime = targetChapter.time;
      if (isPlaying) {
        video.play().catch(() => {});
      }
    }
  }, [activeSceneIndex, isPlaying]);

  // Video time update listener
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    setCurrentTime(video.currentTime);

    // Auto-sync active scene with video progression
    const t = video.currentTime;
    for (let i = CHAPTER_TIMESTAMPS.length - 1; i >= 0; i--) {
      if (t >= CHAPTER_TIMESTAMPS[i].time - 0.5) {
        if (activeSceneIndex !== i) {
          onSceneChange(i);
        }
        break;
      }
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = newSpeed;
    }
  };

  const toggleFullscreen = () => {
    if (!theaterRef.current) return;
    if (!document.fullscreenElement) {
      theaterRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Format timecode (e.g. 00:01:24)
  const formatTimecode = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const f = Math.floor((sec % 1) * 24);
    return `00:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${f.toString().padStart(2, '0')}`;
  };

  const currentChapter = CHAPTER_TIMESTAMPS[activeSceneIndex] || CHAPTER_TIMESTAMPS[0];

  return (
    <div
      ref={theaterRef}
      className="relative w-full rounded-3xl overflow-hidden border border-golden-caramel/50 bg-[#120705] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]"
    >
      {/* Ambient Theater Backlight Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-burnt-caramel/20 via-golden-caramel/20 to-warm-crema/20 blur-xl opacity-60 pointer-events-none" />

      {/* Top Cinema Header Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-roasted-coffee/60 bg-espresso/90 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-golden-caramel">
              CREMA CINEMATHEQUE • 4K COMMERCIAL
            </span>
          </div>

          <span className="hidden sm:inline font-mono text-[10px] text-warm-crema/60 uppercase tracking-widest border-l border-roasted-coffee/80 pl-3">
            Master 35mm Anamorphic T1.3
          </span>
        </div>

        {/* View Mode Switcher: 4K Film vs 3D WebGL */}
        <div className="flex items-center gap-1.5 rounded-full border border-golden-caramel/40 bg-chocolate/60 p-1 font-mono text-xs">
          <button
            onClick={() => setViewMode('video')}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs uppercase tracking-wider transition-all duration-300 ${
              viewMode === 'video'
                ? 'bg-golden-caramel text-espresso font-bold shadow-md'
                : 'text-warm-crema/80 hover:text-milk-foam'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>4K Cinema Film</span>
          </button>

          <button
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs uppercase tracking-wider transition-all duration-300 ${
              viewMode === '3d'
                ? 'bg-golden-caramel text-espresso font-bold shadow-md'
                : 'text-warm-crema/80 hover:text-milk-foam'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>3D Interactive Lab</span>
          </button>
        </div>
      </div>

      {/* Main Cinema Viewport (Widescreen 21:9 / 16:9 Cinema Ratio) */}
      <div className="relative aspect-[16/9] md:aspect-[21/10] w-full overflow-hidden bg-black flex items-center justify-center">
        {viewMode === 'video' ? (
          <div className="relative h-full w-full">
            <video
              ref={videoRef}
              src="/videos/coffee-cinematic-1.mp4"
              playsInline
              autoPlay
              muted={isMuted}
              loop
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={() => {
                if (videoRef.current) setDuration(videoRef.current.duration || 104.8);
              }}
              className="h-full w-full object-cover"
            />

            {/* Subtle Vignette & Letterbox Cinema Shadow */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/40" />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/40 via-transparent to-black/40" />

            {/* Floating Live Subtitles / Director Notes */}
            <div className="absolute bottom-16 left-6 right-6 z-20 pointer-events-none flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
              <div className="bg-espresso/80 border border-golden-caramel/30 rounded-2xl p-4 backdrop-blur-md max-w-lg shadow-2xl">
                <div className="flex items-center gap-2 font-mono text-[10px] text-golden-caramel uppercase tracking-[0.2em] mb-1">
                  <span>Scene 0{activeSceneIndex + 1}</span>
                  <span>•</span>
                  <span>{currentChapter.title}</span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl text-milk-foam font-normal">
                  {currentChapter.label}
                </h4>
              </div>

              <div className="hidden sm:flex items-center gap-3 bg-espresso/80 border border-roasted-coffee/80 rounded-xl px-3 py-1.5 font-mono text-xs text-warm-crema/90 backdrop-blur-md">
                <span className="text-[10px] text-golden-caramel uppercase tracking-widest">TIMECODE</span>
                <span className="font-mono text-milk-foam">{formatTimecode(currentTime)}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-full w-full">
            <CinematicCoffee3D sceneIndex={activeSceneIndex} />
          </div>
        )}
      </div>

      {/* Cinema Transport Controller Bar */}
      <div className="relative z-20 border-t border-roasted-coffee/60 bg-espresso/95 p-4 sm:p-5 backdrop-blur-xl">
        {/* Scrubbable Progress Timeline */}
        <div className="relative w-full mb-4">
          <div className="flex justify-between items-center font-mono text-[10px] text-warm-crema/70 mb-1.5">
            <span className="flex items-center gap-1.5 text-golden-caramel">
              <Sparkles className="h-3 w-3" />
              <span>{currentChapter.title} ({formatTimecode(currentTime)})</span>
            </span>
            <span>{formatTimecode(duration)}</span>
          </div>

          <div
            onClick={(e) => {
              if (viewMode !== 'video' || !videoRef.current) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const clickPercent = (e.clientX - rect.left) / rect.width;
              videoRef.current.currentTime = clickPercent * duration;
            }}
            className="group relative h-2.5 w-full cursor-pointer rounded-full bg-chocolate border border-roasted-coffee/60 overflow-hidden"
          >
            <div
              style={{ width: `${(currentTime / duration) * 100}%` }}
              className="h-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema transition-all duration-100"
            />
            {/* Chapter Markers on the timeline */}
            {CHAPTER_TIMESTAMPS.map((ch) => (
              <div
                key={ch.sceneIndex}
                style={{ left: `${(ch.time / duration) * 100}%` }}
                className="absolute top-0 bottom-0 w-0.5 bg-milk-foam/40"
                title={ch.title}
              />
            ))}
          </div>
        </div>

        {/* Transport Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Left: Play/Pause, Mute, Volume */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              data-magnetic="true"
              aria-label={isPlaying ? 'Pause film' : 'Play film'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-golden-caramel text-espresso transition-transform hover:scale-105 active:scale-95"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>

            <button
              onClick={toggleMute}
              data-magnetic="true"
              aria-label={isMuted ? 'Unmute film soundtrack' : 'Mute film soundtrack'}
              className="flex items-center gap-2 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-golden-caramel" />
                  <span className="hidden sm:inline">Unmute Film</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-golden-caramel animate-pulse" />
                  <span className="hidden sm:inline">Audio Playing</span>
                </>
              )}
            </button>
          </div>

          {/* Center: Chapter Jump Buttons */}
          <div className="hidden lg:flex items-center gap-1.5">
            {CHAPTER_TIMESTAMPS.map((ch) => (
              <button
                key={ch.sceneIndex}
                onClick={() => {
                  onSceneChange(ch.sceneIndex);
                  if (videoRef.current) {
                    videoRef.current.currentTime = ch.time;
                  }
                }}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-all duration-300 ${
                  activeSceneIndex === ch.sceneIndex
                    ? 'bg-golden-caramel text-espresso font-bold shadow-md'
                    : 'bg-chocolate/40 text-warm-crema/70 hover:text-milk-foam hover:bg-chocolate'
                }`}
              >
                0{ch.sceneIndex + 1} {ch.title}
              </button>
            ))}
          </div>

          {/* Right: Speed & Fullscreen */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-roasted-coffee/60 bg-chocolate/40 p-0.5 font-mono text-[10px]">
              {[0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  onClick={() => handleSpeedChange(s)}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    speed === s
                      ? 'bg-golden-caramel text-espresso font-bold'
                      : 'text-warm-crema/70 hover:text-milk-foam'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            <button
              onClick={toggleFullscreen}
              aria-label="Toggle Fullscreen"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/50 text-warm-crema hover:text-milk-foam transition-colors"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
