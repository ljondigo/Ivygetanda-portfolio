import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '../lib/ease';

/**
 * Full-screen image viewer shared by the photo galleries.
 * `items` is an array of image objects ({ src, srcSet, alt, caption }), plus an
 * optional `label` shown before the caption. Keyboard: Esc closes,
 * ←/→ step, Tab is trapped inside the dialog, and focus returns on close.
 */
export default function Lightbox({ items, index, onClose, onStep, label = 'Photograph viewer' }) {
  const closeRef = useRef(null);
  const rootRef = useRef(null);
  const image = items[index];
  const many = items.length > 1;

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (many && e.key === 'ArrowRight') onStep(1);
      if (many && e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'Tab') {
        const nodes = rootRef.current?.querySelectorAll('button') ?? [];
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose, onStep, many]);

  // Touch swipe for phones.
  const touch = useRef(null);
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current === null || !many) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 48) onStep(dx < 0 ? 1 : -1);
    touch.current = null;
  };

  const navBtn =
    'absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-ivory/20 bg-night/60 text-ivory transition-colors hover:border-teal hover:text-teal';

  return (
    <motion.div
      ref={rootRef}
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[100] flex flex-col bg-night/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <div className="frame flex min-h-[var(--nav-h)] items-center justify-between gap-6 py-3" onClick={(e) => e.stopPropagation()}>
        <p className="annot text-steel-300" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          {image.label ? ` — ${image.label}` : ''} — {image.caption}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="annot shrink-0 px-2 py-2 text-ivory hover:text-teal">
          Close ✕
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-10" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <AnimatePresence mode="wait">
          <motion.img
            key={image.src}
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 820px) 80vw, 100vw"
            alt={image.alt}
            className="max-h-[78vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </AnimatePresence>
        {many && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                onStep(-1);
              }}
              className={`${navBtn} left-2 md:left-8`}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                onStep(1);
              }}
              className={`${navBtn} right-2 md:right-8`}
            >
              →
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
