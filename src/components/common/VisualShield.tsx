'use client';

import React from 'react';

interface VisualShieldProps {
  children: React.ReactNode;
  className?: string;
  showWatermark?: boolean;
}

/**
 * VisualShield
 * Wraps visual assets with an invisible protective layer that deters direct
 * right-click targeting, context menu "Save Image As...", and drag-and-drop extraction,
 * while allowing legitimate click interactions to bubble up unimpeded.
 */
export default function VisualShield({
  children,
  className = '',
  showWatermark = false,
}: VisualShieldProps) {
  return (
    <div
      data-protected-asset="true"
      className={`visual-shield-container relative overflow-hidden select-none ${className}`}
      onContextMenu={(e) => {
        // Prevent default context menu on this visual asset
        e.preventDefault();
      }}
      onDragStart={(e) => {
        // Prevent direct dragging of visual asset
        e.preventDefault();
      }}
    >
      {children}

      {/* Transparent Protective Overlay Shield */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 select-none"
        style={{
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
        }}
      />

      {/* Subtle Luxury Micro-Watermark (Optional) */}
      {showWatermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 z-20 font-mono text-[9px] uppercase tracking-widest text-warm-crema/40 bg-espresso/60 px-2 py-0.5 rounded-sm backdrop-blur-xs select-none"
        >
          CREMA ©
        </div>
      )}
    </div>
  );
}
