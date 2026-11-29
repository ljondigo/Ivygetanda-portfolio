import { IMAGES } from '../data/content';
import { DrawLine, MaskedImage, MaskedLines, Reveal, SectionMark } from '../components/motion';

const ARC = [
  { year: '2021', label: 'Housing & civil works', note: 'Engineer Trainee' },
  { year: '2022', label: 'Structural design', note: 'Part-time practice' },
  { year: '2023', label: 'Road construction', note: 'KeRRA' },
  { year: 'Now', label: 'Project management', note: 'Sidian Bank' },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-paper relative bg-paper py-section text-ink">
      <div className="frame">
        <SectionMark index="01" label="About" tone="light" />

        <MaskedLines
          as="h2"
          className="mt-10 max-w-[30ch] font-display text-display-lg font-medium text-ink"
          lines={[
            <span key="a" id="about-title">An engineering foundation,</span>,
            'shaped by the ambition to',
            <em key="c" className="text-navy-700">understand how things work —</em>,
            'and to make ideas tangible.',
          ]}
        />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-5 lg:col-span-4">
            <div className="relative mr-6 mt-6 sm:mr-8 sm:mt-8">
              <span aria-hidden="true" className="absolute -right-6 -top-6 h-full w-full bg-navy-600 sm:-right-8 sm:-top-8" />
              <span aria-hidden="true" className="absolute -bottom-3 -left-3 h-full w-full border border-brass/70" />
              <MaskedImage
                image={IMAGES.portrait}
                sizes="(min-width: 820px) 34vw, 90vw"
                className="relative aspect-[4/5] bg-navy-900"
                imgClassName="object-[50%_20%]"
              />
            </div>
            <figcaption className="annot mt-8 flex justify-between text-ink-soft">
              <span>Fig. 02</span>
              <span>Ivy Mwango Getanda</span>
            </figcaption>
          </figure>

          <div className="md:col-span-7 md:pl-8 lg:col-span-6 lg:col-start-6 lg:pl-16">
            <Reveal className="space-y-6 text-[1.0625rem] leading-[1.8] text-ink-soft">
              <p className="text-lede text-ink">
                Ivy’s practice began where engineering careers should — on site, and at the design desk.
              </p>
              <p>
                As an Engineer Trainee with the State Department for Housing and Urban Development, she worked on the
                design, supervision and the entire construction process of affordable housing at the Meteorological Site
                in Nairobi. Part-time structural design followed: residential and institutional buildings of up to eight
                storeys, carried from analysis through detailing to Bills of Quantities and Materials.
              </p>
              <p>
                On the Kieni Kiandege–Mworoga–Maara Road for the Kenya Rural Roads Authority she progressed from
                Assistant Engineer to Assistant Resident Engineer — applying road-design skills and management principles
                on a live construction site.
              </p>
              <p>
                Today she works as a Project Manager at Sidian Bank. The setting has changed; the discipline
                has not. Understand the problem, plan the work, coordinate the people, and deliver what was promised.
              </p>
            </Reveal>

            {/* Career arc */}
            <div className="mt-16">
              <p className="annot mb-6 text-steel-600">Career arc</p>
              <div className="relative text-ink/25">
                <DrawLine className="absolute left-0 top-[5px] hidden sm:block" />
                <ol className="grid gap-6 sm:grid-cols-4 sm:gap-4">
                  {ARC.map((s, i) => (
                    <Reveal as="li" key={s.year} delay={0.15 * i} className="relative flex gap-4 sm:block">
                      <span
                        className={`relative z-10 mt-1 block h-[11px] w-[11px] shrink-0 border ${
                          s.year === 'Now' ? 'border-teal-700 bg-teal-700' : 'border-ink/50 bg-paper'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="sm:mt-5">
                        <p className="font-display text-2xl font-semibold text-ink">{s.year}</p>
                        <p className="mt-1 text-sm font-semibold text-ink">{s.label}</p>
                        <p className="annot mt-1 text-ink-soft">{s.note}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
