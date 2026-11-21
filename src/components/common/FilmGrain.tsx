'use client';

export default function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage: 'url(/textures/grain.svg)',
        backgroundRepeat: 'repeat',
      }}
    />
  );
}
