import { Link } from 'react-router-dom';
import { EXPERIENCE } from '../data/content';
import { DrawLine, MaskedLines, Reveal, SectionMark } from '../components/motion';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="on-paper blueprint-paper relative bg-paper py-section text-ink">
      <div className="frame grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <SectionMark index="04" label="Experience" tone="light" />
            <MaskedLines
              as="h2"
              className="mt-10 font-display text-display-md font-medium"
              lines={[<span key="a" id="experience-title">A record of</span>, <em key="b" className="text-navy-700">progression.</em>]}
            />
            <Reveal delay={0.15} className="mt-6 max-w-sm leading-[1.8] text-ink-soft">
              <p>From trainee on a housing site to resident engineer on a ten-kilometre road — and onward into project management.</p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8">
              <a
                href="https://drive.google.com/drive/folders/1Aeg-TSFQbGfnNeGxOCMATrnojStefQpc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 border-b border-ink/30 pb-1 text-sm font-semibold text-ink transition-colors hover:border-teal-700 hover:text-teal-700"
              >
                Download CV <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens Google Drive in a new tab)</span>
              </a>
            </Reveal>
          </div>
        </div>

        <ol className="relative lg:col-span-8">
          <span className="absolute bottom-0 left-[5px] top-2 text-ink/15 md:left-[calc(9rem+5px)]" aria-hidden="true">
            <DrawLine vertical />
          </span>
          {EXPERIENCE.map((job, i) => (
            <Reveal as="li" key={job.id} delay={Math.min(i, 3) * 0.06} className="relative grid gap-2 pb-12 pl-9 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-0 md:pl-0">
              <p className="annot pt-1 text-ink-soft md:pr-6 md:text-right">{job.period}</p>
              <div className="relative md:pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute -left-9 top-1.5 h-[11px] w-[11px] border md:-left-0 ${
                    job.current ? 'border-teal-700 bg-teal-700' : 'border-ink/40 bg-paper'
                  }`}
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-display text-[1.75rem] font-semibold leading-tight text-ink">{job.role}</h3>
                  {job.current && (
                    <span className="annot border border-teal-700/50 px-2 py-0.5 text-teal-700">Current</span>
                  )}
                </div>
                <p className="mt-1 text-[0.9375rem] font-semibold text-navy-700">{job.org}</p>
                {job.project && <p className="mt-1 text-sm text-ink-soft">{job.project}</p>}
                {job.description && <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">{job.description}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="annot text-steel-600">{job.sector}</span>
                  {job.projectSlug && (
                    <Link
                      to={`/projects/${job.projectSlug}`}
                      className="link-underline text-sm font-semibold text-ink hover:text-teal-700"
                    >
                      View project →
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
