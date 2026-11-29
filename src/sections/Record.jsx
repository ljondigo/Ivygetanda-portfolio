import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RECORD } from '../data/content';
import { EASE, MaskedLines, Reveal, SectionMark } from '../components/motion';

function Entry({ item, index }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <Reveal as="li" delay={0.05 * index} className="border-b border-ivory/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group grid w-full grid-cols-[1fr_auto] items-start gap-6 py-7 text-left md:grid-cols-[10rem_1fr_auto] md:gap-10"
        >
          <span className="annot hidden pt-2 text-steel-300 md:block">{item.date}</span>
          <span>
            <span className="annot mb-2 block text-teal">
              {item.type}
              <span className="text-steel-300 md:hidden"> · {item.date}</span>
            </span>
            <span className="block font-display text-[1.6rem] font-medium leading-snug text-ivory transition-colors group-hover:text-teal sm:text-[1.875rem]">
              {item.title}
            </span>
            {item.venue && <span className="mt-2 block text-[0.875rem] text-mist">{item.venue}</span>}
          </span>
          <span
            aria-hidden="true"
            className="relative mt-2 grid h-9 w-9 shrink-0 place-items-center border border-ivory/20 transition-colors group-hover:border-teal"
          >
            <span className="absolute h-px w-3 bg-ivory" />
            <span className={`absolute h-3 w-px bg-ivory transition-transform duration-500 ease-arch ${open ? 'scale-y-0' : ''}`} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-8 leading-[1.8] md:ml-[12.5rem]">{item.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

export default function Record() {
  return (
    <section id="record" aria-labelledby="record-title" className="relative bg-night py-section">
      <div className="frame">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMark index="08" label="Research & recognition" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-md font-medium text-ivory"
              lines={[<span key="a" id="record-title">Contributing to</span>, <em key="b" className="text-teal">the profession.</em>]}
            />
          </div>
          <Reveal className="max-w-md leading-[1.8] lg:col-span-4 lg:col-start-9">
            <p>
              Papers presented at the World Engineers Convention, the Ghana Institution of Engineers and the American
              Concrete Institute — alongside fellowships in leadership and innovation.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 border-t border-ivory/10">
          {RECORD.map((item, i) => (
            <Entry key={item.title} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
