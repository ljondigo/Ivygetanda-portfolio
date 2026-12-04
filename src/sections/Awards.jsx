import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AWARDS } from '../data/content';
import Lightbox from '../components/Lightbox';
import { DrawLine, MaskedImage, MaskedLines, Reveal, SectionMark } from '../components/motion';

// One flat sequence for the viewer, so ←/→ walks every recognition in order.
const SEQUENCE = AWARDS.flatMap((a) => a.images.map((image) => ({ ...image, label: a.title })));
const indexOf = (src) => SEQUENCE.findIndex((s) => s.src === src);

// Registration marks: drawing-sheet corner ticks that sit just outside the mat.
const TICKS = [
  '-left-2 -top-2 border-l border-t',
  '-right-2 -top-2 border-r border-t',
  '-bottom-2 -left-2 border-b border-l',
  '-bottom-2 -right-2 border-b border-r',
];

function Plate({ image, plate, onOpen, delay }) {
  return (
    <li className={image.cls}>
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left"
        aria-label={`View image: ${image.caption}`}
      >
        <span className="relative block bg-white p-2 ring-1 ring-ink/10 transition-shadow duration-500 group-hover:ring-ink/30 sm:p-3">
          {TICKS.map((t) => (
            <span key={t} aria-hidden="true" className={`absolute h-4 w-4 border-brass/80 ${t}`} />
          ))}
          {/* The frame takes the photograph's own proportions — nothing is cropped. */}
          <span className="block" style={{ aspectRatio: image.ratio }}>
            <MaskedImage
              image={image}
              sizes={image.sizes}
              delay={delay}
              className="h-full w-full bg-paper"
              imgClassName="object-contain"
            />
          </span>
        </span>
        <span className="mt-4 flex items-baseline justify-between gap-4">
          <span className="annot shrink-0 text-steel-600">Pl. {plate}</span>
          <span className="text-right text-[0.8125rem] leading-snug text-ink-soft transition-colors group-hover:text-ink">
            {image.caption}
          </span>
        </span>
      </button>
    </li>
  );
}

function Recognition({ award, flip, onOpen }) {
  const titleId = `${award.id}-title`;
  return (
    <article aria-labelledby={titleId} className="grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-12 md:gap-8 md:pt-16">
      {/* Text column */}
      <div className={`md:col-span-4 ${flip ? 'md:order-2 md:col-start-9' : ''}`}>
        <div className="md:sticky md:top-[calc(var(--nav-h)+2.5rem)]">
          <Reveal>
            <p aria-hidden="true" className="font-display text-[3.5rem] font-medium italic leading-none text-navy-700/80 md:text-[4.5rem]">
              {award.numeral}
            </p>
            <span className="mt-6 block w-16 text-brass">
              <DrawLine />
            </span>
            <h3 id={titleId} className="mt-6 font-display text-display-sm font-medium leading-tight text-ink">
              {award.title}
            </h3>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {award.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
                  <dt className="annot pt-[0.2rem] text-steel-600">{k}</dt>
                  <dd className="text-[0.9375rem] leading-snug text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {award.quote && (
            <Reveal delay={0.15}>
              <blockquote className="mt-8 border-l border-brass/80 pl-5">
                <p className="font-display text-[1.375rem] italic leading-snug text-ink">“{award.quote}”</p>
                <footer className="annot mt-3 text-ink-soft">From Ivy’s ambassador announcement</footer>
              </blockquote>
            </Reveal>
          )}
        </div>
      </div>

      {/* Gallery column */}
      <ul
        aria-label={`${award.title} — images`}
        className={`grid grid-cols-12 items-start gap-x-6 gap-y-12 md:col-span-8 md:gap-x-8 ${flip ? 'md:order-1 md:col-start-1' : ''}`}
      >
        {award.images.map((image, i) => (
          <Plate
            key={image.src}
            image={image}
            plate={`${award.numeral}.${i + 1}`}
            delay={0.08 * i}
            onOpen={() => onOpen(indexOf(image.src))}
          />
        ))}
      </ul>
    </article>
  );
}

export default function Awards() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + SEQUENCE.length) % SEQUENCE.length), []);

  return (
    <section id="awards" aria-labelledby="awards-title" className="on-paper relative bg-paper py-section text-ink">
      <div className="frame">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMark index="09" label="Recognition" tone="light" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-md font-medium text-ink"
              lines={[<span key="a" id="awards-title">Awards &amp;</span>, <em key="b" className="text-navy-700">Recognition</em>]}
            />
          </div>
          <Reveal className="max-w-md leading-[1.8] text-ink-soft lg:col-span-4 lg:col-start-9">
            <p>
              Three recognitions associated with Ivy’s work with Women in the Built Environment (WITBE), shown as they
              were received: the certificates, the ceremonies and the announcement. Select any image to view it in full.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {AWARDS.map((award, i) => (
            <Recognition key={award.id} award={award} flip={i % 2 === 1} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox items={SEQUENCE} index={open} onClose={close} onStep={step} label="Awards and recognition viewer" />}
      </AnimatePresence>
    </section>
  );
}
