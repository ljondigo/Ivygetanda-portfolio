import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '../data/content';
import { MaskedLines, Reveal, SectionMark } from '../components/motion';

export default function Outlook() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%']);
  const img = IMAGES.columns;

  return (
    <section
      id="outlook"
      ref={ref}
      aria-labelledby="outlook-title"
      className="relative isolate flex min-h-[90svh] items-end overflow-hidden bg-night py-section md:items-center"
    >
      <motion.div aria-hidden="true" className="absolute -inset-y-[14%] inset-x-0 -z-20" style={{ y }}>
        <div className="duotone h-full w-full">
          <img
            src={img.src}
            srcSet={img.srcSet}
            sizes="100vw"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[60%_50%]"
          />
        </div>
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(8,26,66,0.97)_10%,rgba(8,26,66,0.55)_60%,rgba(8,26,66,0.7)_100%)] md:bg-[linear-gradient(90deg,rgba(8,26,66,0.95)_0%,rgba(8,26,66,0.7)_45%,rgba(8,26,66,0.2)_100%)]"
      />

      <div className="frame">
        <SectionMark index="09" label="Outlook" />
        <MaskedLines
          as="h2"
          className="mt-10 max-w-[22ch] font-display text-display-lg font-medium text-ivory"
          lines={[
            <span key="a" id="outlook-title">Beyond the structures</span>,
            'we build lies the',
            <em key="c" className="text-teal">impact they create.</em>,
          ]}
        />
        <Reveal delay={0.2} className="mt-10 grid max-w-3xl gap-8 sm:grid-cols-2">
          <p className="leading-[1.8]">
            Ivy’s research points in one direction: infrastructure that lasts longer, adapts to a changing climate and
            costs less to the environment — from self-healing concrete to flood mitigation and green building.
          </p>
          <p className="leading-[1.8]">
            Her path points in another: towards the delivery side of development, where engineering judgement meets
            planning, budgets and people — and where mentorship builds the next generation of engineers.
          </p>
        </Reveal>
      </div>
      <p className="annot absolute bottom-6 right-gutter hidden text-steel-300 md:block">Fig. 08 — {img.caption}</p>
    </section>
  );
}
