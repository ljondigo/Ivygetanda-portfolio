import { motion } from 'framer-motion';
import { IMAGES } from '../data/content';
import { EASE } from '../components/motion';

// Three discipline panels that straddle the hero/About boundary — a layered,
// architectural overlap (informed by the STRATECH reference). Each panel names
// a discipline, not a project: photographs are not attributed to projects.
const PANELS = [
  { no: '01', title: 'Roads', text: 'Design and site engineering on a 10 km rural road.', image: 'road', href: '#projects' },
  { no: '02', title: 'Structures', text: 'Reinforced-concrete buildings, designed and detailed to quantities.', image: 'rebar', href: '#foundation' },
  { no: '03', title: 'Delivery', text: 'Coordinating people, plans and drawings through to completion.', image: 'drawings', href: '#approach' },
];

export default function Disciplines() {
  return (
    <div className="relative z-10 -mt-24 md:-mt-28">
      <ul
        aria-label="Disciplines"
        className="frame flex scroll-px-gutter snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {PANELS.map((p, i) => {
          const img = IMAGES[p.image];
          return (
            <motion.li
              key={p.no}
              className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto"
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EASE, delay: 1.6 + i * 0.12 }}
            >
              <a
                href={p.href}
                className="group block h-full border border-ivory/10 bg-navy-800 shadow-[0_30px_60px_-30px_rgba(6,17,39,0.65)] transition-colors duration-500 hover:border-teal/50"
              >
                <div className="duotone duotone-reveal aspect-[16/10]">
                  <img
                    src={img.src}
                    srcSet={img.srcSet}
                    sizes="(min-width: 820px) 30vw, 78vw"
                    alt={img.alt}
                    width={img.width}
                    height={Math.round(img.width / img.ratio)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-arch group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="annot text-steel-300">{p.no}</p>
                    <p className="mt-1.5 font-display text-[1.75rem] font-medium leading-none text-ivory">{p.title}</p>
                    <p className="mt-3 text-[0.875rem] leading-relaxed text-mist">{p.text}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 grid h-9 w-9 shrink-0 place-items-center border border-ivory/20 text-ivory transition-all duration-500 ease-arch group-hover:border-teal group-hover:bg-teal group-hover:text-night"
                  >
                    →
                  </span>
                </div>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
