import { CAPABILITIES } from '../data/content';
import { DrawLine, MaskedLines, Reveal, SectionMark } from '../components/motion';

export default function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="on-paper relative bg-paper py-section text-ink">
      <div className="frame">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionMark index="07" label="Capabilities" tone="light" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-md font-medium"
              lines={[<span key="a" id="capabilities-title">A specification</span>, <em key="b" className="text-navy-700">of practice.</em>]}
            />
          </div>
          <Reveal className="max-w-md self-end leading-[1.8] text-ink-soft lg:col-span-5 lg:col-start-8">
            <p>
              Technical depth from structural and road engineering, paired with the planning and coordination methods that
              carry work through to delivery.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid md:mt-20 md:grid-cols-2">
          {CAPABILITIES.map((c, i) => (
            <Reveal
              key={c.no}
              delay={0.06 * (i % 2)}
              className={`group relative py-10 md:py-12 ${i % 2 === 0 ? 'md:pr-12' : 'md:border-l md:border-ink/10 md:pl-12'}`}
            >
              <span className="absolute inset-x-0 top-0 text-ink/15" aria-hidden="true">
                <DrawLine delay={0.05 * i} />
              </span>
              <div className="flex items-start gap-6">
                <span className="font-display text-5xl font-medium leading-none text-ink/15 transition-colors duration-500 group-hover:text-teal-700">
                  {c.no}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-[1.75rem] font-semibold leading-tight text-ink">{c.title}</h3>
                  <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft">{c.text}</p>
                  {c.tools.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2" aria-label={`${c.title} tools`}>
                      {c.tools.map((t) => (
                        <li key={t} className="annot text-steel-600">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
