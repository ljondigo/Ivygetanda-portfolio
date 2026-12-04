import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IMAGES } from '../data/content';
import Lightbox from '../components/Lightbox';
import { MaskedImage, MaskedLines, Reveal, SectionMark } from '../components/motion';

// Asymmetric placement on a 12-column grid (desktop); stacks on mobile.
const LAYOUT = [
  { key: 'grading', cls: 'md:col-span-7 aspect-[3/2]', sizes: '(min-width: 820px) 58vw, 92vw', dir: 'up' },
  { key: 'masonry', cls: 'md:col-span-4 md:col-start-9 md:mt-28 aspect-[3/4]', sizes: '(min-width: 820px) 33vw, 92vw', dir: 'right' },
  { key: 'testpit', cls: 'md:col-span-4 md:col-start-2 md:-mt-36 aspect-[9/8]', sizes: '(min-width: 820px) 33vw, 92vw', dir: 'left' },
  { key: 'badge', cls: 'md:col-span-6 md:col-start-7 md:mt-10 aspect-[7/5]', pos: 'object-[50%_12%]', sizes: '(min-width: 820px) 50vw, 92vw', dir: 'up' },
];
const ALL = ['grading', 'masonry', 'testpit', 'badge', 'road', 'rebar', 'drawings', 'team', 'survey', 'columns'];
const ALL_IMAGES = ALL.map((k) => IMAGES[k]);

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

      <AnimatePresence>{open !== null && <Lightbox items={ALL_IMAGES} index={open} onClose={close} onStep={step} label="Field photograph viewer" />}</AnimatePresence>
    </section>
  );
}
