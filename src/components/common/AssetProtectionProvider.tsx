'use client';

import { useEffect, useState } from 'react';

/**
 * AssetProtectionProvider
 * Implements reasonable, non-intrusive measures to discourage casual extraction,
 * unauthorized image dragging, direct image downloads, and screen capture of CREMA's
 * proprietary visual assets while preserving 100% normal navigation, accessibility,
 * and text selection for useful content.
 */
export default function AssetProtectionProvider({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [showDeterrenceNotice, setShowDeterrenceNotice] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Prevent Dragging on Visual Media (Images, Canvas, Video)
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isVisualAsset =
        target.tagName === 'IMG' ||
        target.tagName === 'CANVAS' ||
        target.tagName === 'VIDEO' ||
        target.closest('[data-protected-asset="true"]') ||
        target.getAttribute('draggable') === 'false';

      if (isVisualAsset) {
        e.preventDefault();
      }
    };

    // 2. Centralized Context Menu Deterrence:
    // Disables the browser's default right-click context menu across the landing page
    // (images, videos, decorative elements, cards, backgrounds, and visual assets).
    // Specifically preserves form inputs and text areas so text editing remains accessible.
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Do not interfere with form inputs, text areas, or editable elements
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        Boolean(target.closest('input, textarea, [contenteditable="true"]'));

      if (!isInput) {
        // Prevent default context menu across the entire page
        e.preventDefault();
        triggerSubtleNotice();
      }
    };

    // 3. Intercept Casual Page / Asset Save Shortcuts (Ctrl+S / Cmd+S)
    const handleKeyDown = (e: KeyboardEvent) => {
      const isSaveShortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's';
      if (isSaveShortcut) {
        e.preventDefault();
        triggerSubtleNotice();
      }

      // 4. Evaluate Screenshot-Detection (PrintScreen key capture)
      // Browsers do not block OS-level screenshots, but we can detect when PrintScreen is triggered
      // to display subtle visual ownership notice or momentary atmospheric veil.
      if (e.key === 'PrintScreen') {
        triggerSubtleNotice();
      }
    };

    // Trigger non-intrusive luxury micro-notice for 2.2 seconds
    let timeoutId: NodeJS.Timeout;
    const triggerSubtleNotice = () => {
      setShowDeterrenceNotice(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setShowDeterrenceNotice(false);
      }, 2400);
    };

    // Attach listeners with passive: false where preventDefault is required
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      {children}

      {/* Non-intrusive Luxury Visual Asset Copyright Notice (Bottom right subtle pill) */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 pointer-events-none transition-all duration-500 transform ${
          showDeterrenceNotice
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2.5 rounded-full border border-golden-caramel/50 bg-espresso/95 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-warm-crema shadow-[0_10px_30px_rgba(0,0,0,0.85)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
          <span>CREMA Atelier • Protected Visual Identity ©</span>
        </div>
      </div>
    </>
  );
}
