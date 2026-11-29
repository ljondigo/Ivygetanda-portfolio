// Motion primitives. All animate transform / opacity / clip-path only, run once,
// and collapse to a static state when the user prefers reduced motion
// (handled globally by <MotionConfig reducedMotion="user"> in main.jsx).
import { motion, useReducedMotion } from 'framer-motion';

import { EASE } from '../lib/ease';
export { EASE };
const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' };

/** Fade + rise. */
export function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Line-by-line masked headline reveal. `lines` is an array of strings/nodes. */
export function MaskedLines({ lines, as = 'h2', className, lineClassName = '', delay = 0, stagger = 0.09, animateOnMount = false }) {
  const Tag = motion[as];
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClassName}`}
            variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Image revealed through an architectural clip-path wipe, with a slight settle. */
export function MaskedImage({ image, className = '', imgClassName = '', sizes = '100vw', direction = 'up', priority = false, delay = 0 }) {
  const reduce = useReducedMotion();
  const from = {
    up: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[direction];
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: from }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, ease: EASE, delay }}
    >
      <motion.img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={Math.round(image.width / image.ratio)}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.8, ease: EASE, delay }}
      />
    </motion.div>
  );
}

/** A hairline that draws itself across its container. */
export function DrawLine({ className = '', vertical = false, delay = 0, origin }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block bg-current ${vertical ? 'w-px h-full' : 'h-px w-full'} ${className}`}
      style={{ transformOrigin: origin || (vertical ? 'top' : 'left') }}
      initial={{ [vertical ? 'scaleY' : 'scaleX']: 0 }}
      whileInView={{ [vertical ? 'scaleY' : 'scaleX']: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, ease: EASE, delay }}
    />
  );
}

/** Section heading block: index number, eyebrow label, drawn rule. */
export function SectionMark({ index, label, tone = 'dark', className = '' }) {
  const color = tone === 'dark' ? 'text-steel-300' : 'text-steel-600';
  return (
    <div className={`flex items-center gap-4 ${color} ${className}`}>
      <span className="annot">{index}</span>
      <span className={`w-10 shrink-0 ${tone === 'dark' ? 'opacity-60' : 'text-brass'}`}>
        <DrawLine />
      </span>
      <span className="eyebrow">{label}</span>
    </div>
  );
}
