import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { APPROACH, IMAGES } from '../data/content';
import { MaskedImage, MaskedLines, Reveal, SectionMark } from '../components/motion';

function Step({ step, index, progress }) {
  // Each node lights up as the drawn line reaches it.
  const at = index / (APPROACH.length - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.08), at], [0, 1]);
  const bg = useTransform(lit, (v) => `rgba(93,180,174,${v})`);
  return (
    <li className="relative pl-10 md:pl-0 md:pt-12">
      <motion.span
        aria-hidden="true"
        style={{ backgroundColor: bg }}
        className="absolute left-0 top-1.5 h-[11px] w-[11px] -translate-x-[5px] border border-teal md:left-0 md:top-0 md:translate-x-0 md:-translate-y-[5px]"
      />
      <Reveal delay={0.08 * index}>
        <p className="annot text-steel-300">{step.no}</p>
        <h3 className="mt-2 font-display text-[2rem] font-medium leading-none text-ivory">{step.title}</h3>
        <p className="mt-4 text-[0.9375rem] leading-relaxed md:pr-6">{step.text}</p>
        <p className="annot mt-5 text-teal/90">
          <span className="text-steel-300">On site: </span>
          {step.parallel}
        </p>
      </Reveal>
    </li>
  );
}

export default function Approach() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 30, restDelta: 0.001 });

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-hidden bg-night py-section">
      <div className="frame">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMark index="03" label="Approach" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-lg font-medium text-ivory"
              lines={[<span key="a" id="approach-title">From load paths</span>, <em key="b" className="text-teal">to delivery paths.</em>]}
            />
            <Reveal delay={0.15} className="mt-8 max-w-measure leading-[1.8]">
              <p>
                Engineering and project management share a grammar: define the problem, plan the sequence, coordinate the
                trades, hold the standard, and hand over something that works. This is the working philosophy Ivy brings
                from the site to the programme office.
              </p>
            </Reveal>
          </div>
          <figure className="-mx-gutter lg:col-span-5 lg:col-start-8 lg:ml-0">
            <MaskedImage
              image={IMAGES.team}
              direction="left"
              sizes="(min-width: 1080px) 42vw, 100vw"
              className="duotone duotone-reveal aspect-[9/8] lg:aspect-[4/3.6]"
            />
            <figcaption className="annot mt-3 px-gutter text-steel-300 lg:px-0">Fig. 03 — {IMAGES.team.caption}</figcaption>
          </figure>
        </div>

        <div className="relative mt-20 md:mt-28">
          {/* Track + scroll-linked progress (horizontal on desktop, vertical on mobile) */}
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-ivory/10 md:bottom-auto md:right-0 md:h-px md:w-auto" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-teal md:hidden"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-teal md:block"
          />
          <ol ref={ref} className="grid gap-14 md:grid-cols-5 md:gap-6">
            {APPROACH.map((s, i) => (
              <Step key={s.no} step={s} index={i} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
