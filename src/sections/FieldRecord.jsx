import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGES } from '../data/content';
import { EASE, MaskedImage, MaskedLines, Reveal, SectionMark } from '../components/motion';

// Asymmetric placement on a 12-column grid (desktop); stacks on mobile.
const LAYOUT = [
  { key: 'grading', cls: 'md:col-span-7 aspect-[3/2]', sizes: '(min-width: 820px) 58vw, 92vw', dir: 'up' },
  { key: 'masonry', cls: 'md:col-span-4 md:col-start-9 md:mt-28 aspect-[3/4]', sizes: '(min-width: 820px) 33vw, 92vw', dir: 'right' },
  { key: 'testpit', cls: 'md:col-span-4 md:col-start-2 md:-mt-36 aspect-[9/8]', sizes: '(min-width: 820px) 33vw, 92vw', dir: 'left' },
  { key: 'badge', cls: 'md:col-span-6 md:col-start-7 md:mt-10 aspect-[7/5]', pos: 'object-[50%_12%]', sizes: '(min-width: 820px) 50vw, 92vw', dir: 'up' },
];
const ALL = ['grading', 'masonry', 'testpit', 'badge', 'road', 'rebar', 'drawings', 'team', 'survey', 'columns'];

function Lightbox({ index, onClose, onStep }) {
  const closeRef = useRef(null);
  const image = IMAGES[ALL[index]];

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
      if (e.key === 'Tab') {
        // simple focus trap
        const nodes = document.querySelectorAll('[data-lightbox] button');
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label="Field photograph viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-night/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <div className="frame flex h-[var(--nav-h)] items-center justify-between" onClick={(e) => e.stopPropagation()}>
        <p className="annot text-steel-300" aria-live="polite">
          {String(index + 1).padStart(2, '0')} / {String(ALL.length).padStart(2, '0')} — {image.caption}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="annot px-2 py-2 text-ivory hover:text-teal">
          Close ✕
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-10">
        <AnimatePresence mode="wait">
          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="max-h-[78vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </AnimatePresence>
        <button
          type="button"
          aria-label="Previous photograph"
          onClick={(e) => {
            e.stopPropagation();
            onStep(-1);
          }}
          className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-ivory/20 bg-night/60 text-ivory hover:border-teal hover:text-teal md:left-8"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next photograph"
          onClick={(e) => {
            e.stopPropagation();
            onStep(1);
          }}
          className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-ivory/20 bg-night/60 text-ivory hover:border-teal hover:text-teal md:right-8"
        >
          →
        </button>
      </div>
    </motion.div>
  );
}

export default function FieldRecord() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + ALL.length) % ALL.length), []);

  return (
    <section id="field" aria-labelledby="field-title" className="relative bg-night py-section">
      <div className="frame">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionMark index="05" label="Field record" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-md font-medium text-ivory"
              lines={[<span key="a" id="field-title">Where the drawings</span>, <em key="b" className="text-teal">meet the ground.</em>]}
            />
          </div>
          <Reveal className="max-w-sm text-[0.9375rem] leading-relaxed">
            <p>
              Photographs from Ivy’s time on construction sites — setting out, inspection, earthworks and reinforcement.
              Select any image to view it in full colour.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          {LAYOUT.map((item, i) => {
            const image = IMAGES[item.key];
            return (
              <li key={item.key} className={item.cls.replace(/aspect-\S+/, '')}>
                <button
                  type="button"
                  onClick={() => setOpen(ALL.indexOf(item.key))}
                  className="group block w-full text-left"
                  aria-label={`View photograph: ${image.caption}`}
                >
                  <MaskedImage
                    image={image}
                    sizes={item.sizes}
                    direction={item.dir}
                    delay={0.05 * i}
                    className={`duotone duotone-reveal ${item.cls.match(/aspect-\S+/)[0]}`}
                    imgClassName={item.pos || ''}
                  />
                  <span className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="annot text-steel-300">Fig. {String(i + 4).padStart(2, '0')}</span>
                    <span className="text-right text-[0.8125rem] text-mist transition-colors group-hover:text-ivory">{image.caption}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
}
