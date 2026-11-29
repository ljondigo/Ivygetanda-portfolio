import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/content';
import { DrawLine, EASE, MaskedLines, Reveal } from '../components/motion';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const DETAILED = PROJECTS.filter((p) => p.detail);

export default function ProjectPage() {
  const { slug } = useParams();
  const index = DETAILED.findIndex((p) => p.slug === slug);
  const project = DETAILED[index];

  useDocumentMeta({
    title: project ? `${project.title} | Ivy Mwango Getanda` : 'Project not found | Ivy Mwango Getanda',
    description: project ? `${project.summary} ${project.location}.` : 'Project not found.',
    path: `/projects/${slug}`,
  });

  if (!project) return <Navigate to="/404" replace />;
  const next = DETAILED[(index + 1) % DETAILED.length];
  const no = String(index + 1).padStart(2, '0');

  return (
    <article>
      {/* Header — set out like a drawing title sheet */}
      <header className="blueprint relative overflow-hidden bg-night pb-16 pt-[calc(var(--nav-h)+4rem)] md:pb-24 md:pt-[calc(var(--nav-h)+6rem)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[0.05em] top-[calc(var(--nav-h)+1rem)] select-none font-display text-[clamp(10rem,30vw,26rem)] font-medium leading-none text-ivory/[0.035]"
        >
          {no}
        </span>
        <div className="frame relative">
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ol className="annot flex flex-wrap items-center gap-2 text-steel-300">
              <li>
                <Link to="/" className="hover:text-teal">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/#projects" className="hover:text-teal">Selected work</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ivory">Project {no}</li>
            </ol>
          </motion.nav>

          <motion.p
            className="eyebrow mt-12 text-teal"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          >
            {project.category}
          </motion.p>
          <MaskedLines
            as="h1"
            animateOnMount
            delay={0.4}
            className="mt-5 max-w-[18ch] font-display text-display-lg font-medium text-ivory"
            lines={[project.title]}
          />
          <motion.p
            className="mt-8 max-w-2xl text-lede"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          >
            {project.summary}
          </motion.p>

          <motion.dl
            className="mt-14 grid grid-cols-2 border-t border-ivory/15 md:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            {[
              ['Client / via', project.client],
              ['Location', project.location],
              ['Engagement', project.period],
              ['Project no.', no],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-ivory/10 py-5 pr-4 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0">
                <dt className="annot text-steel-300">{k}</dt>
                <dd className="mt-2 text-[0.9375rem] font-medium text-ivory">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </header>

      <div className="on-paper bg-paper py-section text-ink">
        <div className="frame grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
              <p className="annot mb-5 text-steel-600">Key facts</p>
              <dl className="border-t border-ink/15">
                {project.facts.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-4">
                    <dt className="annot text-ink-soft">{k}</dt>
                    <dd className="text-right font-semibold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="space-y-16 lg:col-span-7 lg:col-start-6">
            <Reveal as="section" aria-labelledby="scope">
              <h2 id="scope" className="annot flex items-center gap-4 text-steel-600">
                <span>01</span>
                <span className="w-10 text-ink/30"><DrawLine /></span>
                Scope of work
              </h2>
              <p className="mt-6 font-display text-display-sm font-medium leading-snug text-ink">{project.scope}</p>
            </Reveal>

            <Reveal as="section" aria-labelledby="involvement">
              <h2 id="involvement" className="annot flex items-center gap-4 text-steel-600">
                <span>02</span>
                <span className="w-10 text-ink/30"><DrawLine /></span>
                Ivy’s involvement
              </h2>
              <ul className="mt-6 space-y-4">
                {project.involvement.map((line) => (
                  <li key={line} className="grid grid-cols-[1.5rem_1fr] gap-2 text-[1.0625rem] leading-[1.8] text-ink-soft">
                    <span aria-hidden="true" className="mt-[0.8em] h-px w-3 bg-teal-700" />
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Next project */}
      <Link to={`/projects/${next.slug}`} className="group block border-t border-ivory/10 bg-navy-900 py-20 md:py-28">
        <div className="frame flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="annot text-steel-300">Next project</p>
            <p className="mt-4 font-display text-display-md font-medium text-ivory transition-transform duration-700 ease-arch group-hover:translate-x-3">
              {next.title}
            </p>
            <p className="annot mt-3 text-teal">{next.category}</p>
          </div>
          <span
            aria-hidden="true"
            className="grid h-16 w-16 place-items-center border border-ivory/20 text-2xl text-ivory transition-all duration-500 ease-arch group-hover:border-teal group-hover:bg-teal group-hover:text-night"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
}
