import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/content';
import { DrawLine, MaskedLines, Reveal, SectionMark } from '../components/motion';

const featured = PROJECTS.filter((p) => p.detail);
const further = PROJECTS.filter((p) => !p.detail);

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-navy-900 py-section">
      <div className="frame">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionMark index="06" label="Selected work" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-lg font-medium text-ivory"
              lines={[<span key="a" id="projects-title">Roads, structures</span>, <em key="b" className="text-teal">and homes.</em>]}
            />
          </div>
          <Reveal className="max-w-md leading-[1.8] lg:col-span-4 lg:col-start-9">
            <p>
              Ten projects across road construction, structural design and housing — from a ten-kilometre rural road to
              multi-storey residential and institutional buildings.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 md:mt-24">
          <li aria-hidden="true" className="text-ivory/15">
            <DrawLine />
          </li>
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={0.05 * i} className="group/row relative">
              <Link
                to={`/projects/${p.slug}`}
                className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-3 py-8 transition-colors duration-500 md:grid-cols-[5rem_minmax(0,1.6fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-10"
              >
                <span className="annot text-steel-300 transition-colors duration-500 group-hover:text-teal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block font-display text-display-sm font-medium text-ivory transition-transform duration-700 ease-arch group-hover:translate-x-2">
                    {p.title}
                  </span>
                  <span className="mt-2 block max-w-xl text-[0.9375rem] leading-relaxed text-mist">{p.summary}</span>
                </span>
                <span className="col-start-2 flex flex-col gap-1 md:col-start-auto">
                  <span className="annot text-teal">{p.category}</span>
                  <span className="text-[0.8125rem] text-mist">
                    {p.location} · {p.period}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-12 w-12 place-items-center border border-ivory/20 text-ivory transition-all duration-500 ease-arch group-hover:border-teal group-hover:bg-teal group-hover:text-night md:grid"
                >
                  →
                </span>
              </Link>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-ivory/15" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-teal transition-transform duration-700 ease-arch group-hover/row:scale-x-100"
              />
            </Reveal>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="annot text-steel-300">Further structural commissions</h3>
            <p className="mt-3 max-w-xs text-[0.875rem] leading-relaxed">Additional design and inspection work. Full project records to follow.</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {further.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={0.05 * i} className="flex items-baseline justify-between gap-6 border-b border-ivory/10 py-4">
                <span className="text-[0.9375rem] font-medium text-ivory">{p.title}</span>
                <span className="annot shrink-0 text-right text-mist">{p.location}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
