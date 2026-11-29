import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { IMAGES, PERSON } from '../data/content';
import { EASE, MaskedLines } from '../components/motion';

const GRID = ['A', 'B', 'C', 'D', 'E'];

// Structural gridline overlay — a drawing-sheet convention (lettered column
// grid, level datums). Purely decorative; it represents no real project.
function StructuralGrid() {
  const reduce = useReducedMotion();
  const draw = (delay) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { duration: 2.2, ease: EASE, delay }, opacity: { duration: 0.3, delay } },
        };
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full text-steel-300"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      fill="none"
    >
      {GRID.map((_, i) => {
        const x = 120 + i * 190;
        return <motion.path key={i} d={`M${x} 70 V1000`} stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="0" {...draw(0.6 + i * 0.12)} />;
      })}
      <motion.path d="M0 640 H1000" stroke="currentColor" strokeOpacity="0.14" vectorEffect="non-scaling-stroke" {...draw(1.1)} />
      <motion.path d="M0 300 H1000" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="6 8" vectorEffect="non-scaling-stroke" {...draw(1.3)} />
    </svg>
  );
}

function GridBubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(var(--nav-h)+1.25rem)] hidden h-8 md:block">
      {GRID.map((l, i) => (
        <motion.span
          key={l}
          className="absolute grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border border-steel-300/40 text-[0.65rem] font-semibold text-steel-300/80"
          style={{ left: `${12 + i * 19}%` }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.2 + i * 0.08 }}
        >
          {l}
        </motion.span>
      ))}
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Layered depth: background drifts slowest, grid a little faster, copy fastest.
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '8%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const img = IMAGES.survey;

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-900"
    >
      {/* Layer 1 — photograph */}
      <motion.div className="absolute inset-0 -z-20" style={{ y: bgY }}>
        <motion.div
          className="duotone h-full w-full"
          initial={reduce ? false : { scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ scale: { duration: 2.6, ease: EASE }, opacity: { duration: 1.2 } }}
        >
          <img
            src={img.src}
            srcSet={img.srcSet}
            sizes="100vw"
            alt=""
            width={img.width}
            height={Math.round(img.width / img.ratio)}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[44%_50%] md:object-[0%_50%]"
          />
        </motion.div>
      </motion.div>

      {/* Readability scrim: strongest behind the copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,26,66,0.8)_0%,rgba(8,26,66,0.45)_25%,rgba(8,26,66,0.78)_55%,rgba(8,26,66,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(8,26,66,0.94)_0%,rgba(8,26,66,0.72)_38%,rgba(8,26,66,0.15)_75%),linear-gradient(180deg,rgba(8,26,66,0.55)_0%,transparent_30%,transparent_70%,rgba(8,26,66,0.9)_100%)]"
      />

      {/* Layer 2 — structural grid */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: gridY }}>
        <StructuralGrid />
      </motion.div>
      <GridBubbles />

      {/* Layer 3 — copy */}
      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="frame relative flex flex-1 flex-col justify-end pb-32 pt-[calc(var(--nav-h)+4.5rem)] md:justify-center md:pb-40 md:pt-[calc(var(--nav-h)+3rem)]">
        <motion.p
          className="eyebrow mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-teal sm:gap-x-4"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          <span className="hidden h-px w-10 bg-current sm:block" aria-hidden="true" />
          Civil Engineering <span className="text-steel-300" aria-hidden="true">/</span> Project Management
        </motion.p>

        <h1 className="sr-only">
          {PERSON.name} — Civil Engineer and Project Manager. Engineered foundations, purposeful delivery.
        </h1>
        <MaskedLines
          as="p"
          aria-hidden="true"
          animateOnMount
          delay={0.7}
          stagger={0.12}
          className="max-w-[13ch] font-display text-display-xl font-medium text-ivory"
          lines={[
            'Engineered',
            'foundations.',
            <em key="d" className="font-normal text-ivory/85">Purposeful delivery.</em>,
          ]}
        />

        <motion.p
          className="mt-8 max-w-[38rem] text-lede text-mist"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1.25 }}
        >
          {PERSON.name} is a Graduate Civil Engineer registered with the Engineers Board of Kenya — carrying a
          practice formed on design desks and construction sites into project management at Sidian Bank.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1, delayChildren: 1.45 }}
        >
          {[
            { href: '#about', label: 'Explore the journey', cls: 'btn-primary' },
            { href: '#projects', label: 'View selected work', cls: 'btn-ghost' },
          ].map((b) => (
            <motion.a
              key={b.href}
              href={b.href}
              className={b.cls}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {b.label}
              <span className="arrow" aria-hidden="true">→</span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-44 right-gutter hidden flex-col items-center gap-3 text-mist transition-colors hover:text-teal lg:flex"
      >
        <span className="annot [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/15" aria-hidden="true">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-teal"
            animate={reduce ? {} : { y: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  );
}
