import { useState } from 'react';

const MEMBERSHIPS = [
  'Graduate Engineer of the Engineers Board of Kenya (EBK)',
  'Graduate Member of The Institution of Engineers of Kenya (IEK)',
  'Future Leaders Member of The Association of Consulting Engineers of Kenya (ACEK)',
  'Secretary of the Association of Consulting Engineers (ACEK) Publication and Research Committee',
  'Member of the Architectural Association of Kenya (AAK) – Engineers Chapter',
  'Member of the American Society of Civil Engineers (ASCE)',
  'Member of the Institution of Civil Engineers (ICE)',
  'Member of The International Association of Engineers (IAENG)',
  'Member of the Kenya Green Building Society (Youth Chapter)',
  'Computer literate with effective written and oral communication skills',
  'Technical skills in structural design, road design and analysis software (ProtaStructure, Prokon, Master Series, Civil 3D, AutoCAD)',
  'Passionate about mentorship',
];

const EXPERIENCE = [
  {
    role: 'Assistant Resident Engineer',
    company: 'Kenya Rural Roads Authority (KeRRA) — Construction of Kieni Kiandege–Mworoga–Maara Road',
    location: 'Kenya',
    period: 'June 2024 – Present',
    description: 'Applies Civil 3D road-design skills and management principles on site.',
  },
  {
    role: 'Assistant Engineer',
    company: 'Kenya Rural Roads Authority (KeRRA) — Construction of Kieni Kiandege–Mworoga–Maara Road',
    location: 'Kenya',
    period: 'March 2023 – June 2024',
    description: 'Worked with senior engineers to oversee design concepts and implementation of quality work.',
  },
  {
    role: 'Structural Engineer – Part Time',
    company: 'Miradita Afrika Limited',
    location: 'Kenya',
    period: 'April 2023 – to date',
    description: 'Developed structural designs for the academic block at Baitul-Hikma Integrated International Group of Schools and a residential apartment in Garissa. Continues to conduct structural integrity tests for constructions in and around Nairobi.',
  },
  {
    role: 'Structural Engineer – Part Time',
    company: 'Duham Solutions and Alma El Mara',
    location: 'Kenya',
    period: 'December 2022 – December 2024',
    description: 'Worked under a professional engineer to complete the structural design of a 5-storey residential apartment in Homabay County, including detailing and preparation of the Bill of Quantities and Bill of Materials.',
  },
  {
    role: 'Engineer Trainee',
    company: 'State Department for Housing and Urban Development',
    location: 'Kenya',
    period: 'March 2021 – December 2022',
    description: 'Worked with fellow attachees on design, supervision, and the entire construction process at the Meteorological Site, Nairobi.',
  },
  {
    role: 'Customer Service Representative',
    company: 'Horizon Contact Centers — Multichoice Outbound (GOtv and DStv)',
    location: 'Kenya',
    period: 'January 2017 – August 2017',
    description: 'Contacted designated clients to enroll them in campaigns for Multichoice Kenya, increasing sales through targeted client outreach.',
  },
];

const TOOLS = {
  Engineering: ['AutoCAD', 'Civil 3D', 'ProtaStructure', 'Autodesk Revit'],
  'Project Management': ['Microsoft Project', 'Agile Project Management', 'Kanban', 'Scrum'],
};

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div id="about" className="bg-surface scroll-mt-20 py-16 px-4">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 mb-12">
        <div className="w-full max-w-xs flex justify-center flex-shrink-0">
          <img
            src="/images/profilepic1.jpeg"
            alt="Ivy Mwango Getanda"
            className="rounded-full object-cover w-[240px] h-[240px] ring-4 ring-accent shadow-card"
          />
        </div>

        <div className="w-full text-center lg:text-left">
          <h2 className="text-ink text-3xl font-bold mb-2">
            About <span className="text-accent">Me</span>
          </h2>
          <h3 className="text-navy text-xl font-bold mb-4">Graduate Civil Engineer</h3>
          <ul className="list-disc marker:text-accent px-5 text-justify text-ink-muted font-medium space-y-1.5 text-sm sm:text-base">
            {MEMBERSHIPS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={() => setShowMore((v) => !v)}
          aria-expanded={showMore}
          className="bg-navy text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-navy-light hover:ring-2 hover:ring-accent transition"
        >
          {showMore ? 'See Less' : 'See Experience & Tools'}
        </button>

        {showMore && (
          <div className="container mt-10 max-w-3xl">
            <h3 className="text-navy text-2xl font-bold mb-6 text-center">Experience</h3>

            <div className="space-y-4">
              {EXPERIENCE.map((job) => (
                <div key={`${job.role}-${job.period}`} className="bg-white rounded-lg shadow-card p-5 border-l-4 border-accent">
                  <h4 className="text-navy text-lg font-bold">{job.role}</h4>
                  <p className="text-ink font-semibold text-sm">
                    {job.company} <span className="text-accent-dark font-bold">— {job.location}</span>
                  </p>
                  <p className="text-ink-muted font-bold text-xs mt-1 uppercase tracking-wide">{job.period}</p>
                  <p className="text-ink-muted mt-2 text-sm sm:text-base">{job.description}</p>
                </div>
              ))}
            </div>

            <h3 className="text-navy text-2xl font-bold mt-10 mb-4 text-center">Tools & Software</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Object.entries(TOOLS).map(([category, items]) => (
                <div key={category} className="bg-white rounded-lg shadow-card p-5">
                  <h4 className="text-accent-dark text-lg font-bold mb-2">{category}</h4>
                  <ul className="list-disc marker:text-accent px-5 text-ink-muted font-medium space-y-1 text-sm">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default About;
