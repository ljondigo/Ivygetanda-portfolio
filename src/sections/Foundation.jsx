import { MEMBERSHIPS } from '../data/content';
import { DrawLine, MaskedLines, Reveal, SectionMark } from '../components/motion';

const DISCIPLINES = [
  { k: 'Structures', v: 'Reinforced-concrete buildings — analysis, design, detailing, quantities, integrity testing.' },
  { k: 'Roads', v: 'Rural road design and construction supervision.' },
  { k: 'Housing', v: 'Affordable housing design, supervision and construction process.' },
];

// Drawn from the subjects of her published papers and presentations.
const INTERESTS = ['Sustainable construction materials', 'Flood risk & climate resilience', 'Green building', 'Sustainable transport technology'];

export default function Foundation() {
  return (
    <section id="foundation" aria-labelledby="foundation-title" className="blueprint relative overflow-hidden bg-navy-900 py-section">
      {/* Dimension line — decorative drawing convention */}
      <div aria-hidden="true" className="frame pointer-events-none absolute inset-x-0 top-10 hidden text-steel-300/40 md:block">
        <div className="relative flex items-center">
          <span className="h-3 w-px bg-current" />
          <DrawLine className="flex-1" />
          <span className="h-3 w-px bg-current" />
          <span className="annot absolute left-1/2 -top-5 -translate-x-1/2 text-steel-300/70">Section B–B · Not to scale</span>
        </div>
      </div>

      <div className="frame">
        <SectionMark index="02" label="Engineering foundation" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:col-span-5">
            <MaskedLines
              as="h2"
              className="font-display text-display-md font-medium text-ivory"
              lines={[<span key="t" id="foundation-title">Trained to see</span>, 'the load path in', <em key="e" className="text-teal">every problem.</em>]}
            />
            <Reveal delay={0.2} className="mt-8 max-w-measure space-y-5 leading-[1.8]">
              <p>
                Civil engineering teaches a particular way of thinking: every element carries something, every decision
                transfers to the next, and nothing stands unless the whole system is sound.
              </p>
              <p>
                Ivy is a Civil Engineering graduate and a registered Graduate Engineer with the Engineers Board of Kenya,
                with technical grounding across structures, roads and housing — and an active voice in the profession
                through its institutions and conferences.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-12">
              <p className="annot mb-4 text-steel-300">Areas of interest</p>
              <ul className="flex flex-wrap gap-2">
                {INTERESTS.map((t) => (
                  <li key={t} className="border border-steel-300/25 px-3 py-1.5 text-[0.8125rem] text-ivory/90">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="border-t border-steel-300/20">
              {DISCIPLINES.map((d, i) => (
                <Reveal key={d.k} delay={0.1 * i} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-steel-300/20 py-6 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-display text-2xl font-medium text-ivory">{d.k}</dt>
                  <dd className="pt-1 text-[0.9375rem] leading-relaxed">{d.v}</dd>
                </Reveal>
              ))}
            </dl>

            {/* Schedule of professional bodies, set out like a drawing schedule */}
            <Reveal delay={0.1} className="mt-14">
              <div className="flex items-baseline justify-between border-b border-steel-300/40 pb-3">
                <h3 className="annot text-ivory">Schedule — Professional bodies</h3>
                <span className="annot text-steel-300">{String(MEMBERSHIPS.length).padStart(2, '0')} entries</span>
              </div>
              <table className="w-full text-left text-[0.875rem]">
                <caption className="sr-only">Professional memberships and standing</caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Abbreviation</th>
                    <th scope="col">Body</th>
                    <th scope="col">Standing</th>
                  </tr>
                </thead>
                <tbody>
                  {MEMBERSHIPS.map((m) => (
                    <tr key={m.abbr} className="border-b border-steel-300/10 align-top transition-colors hover:bg-ivory/[0.03]">
                      <th scope="row" className="w-16 py-3.5 pr-3 font-semibold tracking-wider text-teal sm:w-20">
                        {m.abbr}
                      </th>
                      <td className="py-3.5 pr-4 text-ivory/90">
                        {m.name}
                        <span className="mt-1 block text-[0.8125rem] text-mist sm:hidden">{m.standing}</span>
                      </td>
                      <td className="hidden py-3.5 text-mist sm:table-cell sm:w-[42%]">{m.standing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
