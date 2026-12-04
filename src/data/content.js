// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for all portfolio content.
//
// Every factual statement here is taken from the previous version of
// ivygetanda.com (repository content as of Nov 2026), except the current
// Project Manager role, which was supplied in the redesign brief.
//
// Items listed in PENDING are not displayed (or are displayed generically)
// until the owner supplies them. Do not fill them with assumed facts.
// ─────────────────────────────────────────────────────────────────────────────

export const PENDING = [
  'Start date and responsibilities for the current Project Manager role',
  'Confirm end dates for the KeRRA (listed "June 2024 – Present") and Miradita Afrika (listed "to date") roles',
  'University, degree title and graduation year',
  'A public professional email address for the Contact section',
  'The X/Twitter account linked on the old site (@getandaivy) no longer exists — supply a current handle if one exists',
  'Which field photographs belong to which project (photos are currently captioned by activity only)',
  'Documented outcomes / milestones for individual projects',
];

export const PERSON = {
  name: 'Ivy Mwango Getanda',
  shortName: 'Ivy Getanda',
  monogram: 'IG',
  discipline: 'Civil Engineering',
  currentRole: 'Project Manager',
  registration: 'Graduate Engineer, Engineers Board of Kenya (EBK)',
  location: 'Kenya',
  cvUrl: 'https://drive.google.com/drive/folders/1Aeg-TSFQbGfnNeGxOCMATrnojStefQpc',
  // From the previous site's introduction — her own words.
  summary:
    'A registered Graduate Engineer with the Engineers Board of Kenya, with hands-on experience in designing, implementing and evaluating engineering projects in line with industry standards and safety regulations — and a proven ability to work in multidisciplinary teams and communicate with stakeholders at every level.',
};

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ivy-getanda-a656121a2' },
  { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Ivy-Getanda' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1BQX2C3tzD/' },
];

// ── Images ───────────────────────────────────────────────────────────────────
// Captions describe only what is visible in each photograph.
const img = (name, widths, alt, extra = {}) => ({
  src: `/images/opt/${name}-${widths[widths.length - 1]}.webp`,
  srcSet: widths.map((w) => `/images/opt/${name}-${w}.webp ${w}w`).join(', '),
  width: widths[widths.length - 1],
  alt,
  ...extra,
});

export const IMAGES = {
  survey: img('survey', [960, 1600, 2400], 'Ivy Getanda on site holding a GNSS survey rover while an excavator works a trench behind her', { ratio: 2400 / 1106, caption: 'Setting out with a GNSS rover during earthworks' }),
  road: img('road', [800, 1400], 'Ivy Getanda walking a newly surfaced rural road with colleagues during a site inspection', { ratio: 1400 / 939, caption: 'Inspection walk on a newly surfaced road' }),
  grading: img('grading', [800, 1400], 'Ivy Getanda standing on a graded earthworks platform with a motor grader working behind her', { ratio: 1345 / 958, caption: 'Earthworks — platform grading' }),
  columns: img('columns', [800, 1400, 2200], 'Ivy Getanda beside reinforced concrete column starter bars on a building site', { ratio: 2200 / 1141, caption: 'Column starter bars at foundation level' }),
  masonry: img('masonry', [600, 1000], 'Ivy Getanda standing in a foundation trench beside a stone masonry wall', { ratio: 1000 / 1333, caption: 'Foundation walling in progress' }),
  drawings: img('drawings', [600, 1000], 'Ivy Getanda reviewing construction drawings on site with a colleague', { ratio: 1000 / 889, caption: 'Reviewing drawings with the site team' }),
  rebar: img('rebar', [600, 1000], 'Ivy Getanda measuring reinforcement bar with a tape among prefabricated rebar cages', { ratio: 1000 / 889, caption: 'Checking reinforcement before placement' }),
  team: img('team', [600, 1000], 'Ivy Getanda standing with two colleagues in high-visibility vests in front of prefabricated reinforcement cages', { ratio: 1000 / 889, caption: 'With the site team at the reinforcement yard' }),
  testpit: img('testpit', [600, 1000], 'Ivy Getanda working with a pickaxe inside an excavated pit on site', { ratio: 1000 / 889, caption: 'Hands-on in an excavation' }),
  badge: img('badge', [600, 1000], 'Ivy Getanda on a building site wearing a high-visibility vest with her name badge, holding a phone', { ratio: 1000 / 889, caption: 'Recording site observations' }),
  portrait: img('portrait', [600, 1000], 'Portrait of Ivy Mwango Getanda', { ratio: 853 / 927 }),
};

// ── Experience (verbatim facts from previous site) ────────────────────────────
export const EXPERIENCE = [
  {
    id: 'pm',
    role: 'Project Manager',
    org: 'Sidian Bank',
    period: 'Current',
    sector: 'Banking — project delivery',
    description: null, // pending — see PENDING
    current: true,
  },
  {
    id: 'kerra-are',
    role: 'Assistant Resident Engineer',
    org: 'Kenya Rural Roads Authority (KeRRA)',
    project: 'Construction of Kieni Kiandege–Mworoga–Maara Road',
    period: 'June 2024 – Present',
    sector: 'Roads',
    description: 'Applies Civil 3D road-design skills and management principles on site.',
    projectSlug: 'kieni-kiandege-mworoga-maara-road',
  },
  {
    id: 'kerra-ae',
    role: 'Assistant Engineer',
    org: 'Kenya Rural Roads Authority (KeRRA)',
    project: 'Construction of Kieni Kiandege–Mworoga–Maara Road',
    period: 'March 2023 – June 2024',
    sector: 'Roads',
    description: 'Worked with senior engineers to oversee design concepts and the implementation of quality work.',
    projectSlug: 'kieni-kiandege-mworoga-maara-road',
  },
  {
    id: 'miradita',
    role: 'Structural Engineer (Part-time)',
    org: 'Miradita Afrika Limited',
    period: 'April 2023 – to date',
    sector: 'Structures',
    description:
      'Developed structural designs for the academic block at Baitul-Hikma Integrated International Group of Schools and a residential apartment in Garissa. Continues to conduct structural integrity tests for constructions in and around Nairobi.',
  },
  {
    id: 'duham',
    role: 'Structural Engineer (Part-time)',
    org: 'Duham Solutions and Alma El Mara',
    period: 'December 2022 – December 2024',
    sector: 'Structures',
    description:
      'Worked under a professional engineer to complete the structural design of a 5-storey residential apartment in Homabay County, including detailing and preparation of the Bill of Quantities and Bill of Materials.',
  },
  {
    id: 'housing',
    role: 'Engineer Trainee',
    org: 'State Department for Housing and Urban Development',
    period: 'March 2021 – December 2022',
    sector: 'Housing',
    description:
      'Worked with fellow attachees on design, supervision and the entire construction process at the Meteorological Site, Nairobi.',
  },
  {
    id: 'horizon',
    role: 'Customer Service Representative',
    org: 'Horizon Contact Centers — Multichoice outbound (GOtv & DStv)',
    period: 'January 2017 – August 2017',
    sector: 'Client relations',
    description:
      'Contacted designated clients to enrol them in Multichoice Kenya campaigns, increasing sales through targeted client outreach.',
  },
];

// ── Projects ─────────────────────────────────────────────────────────────────
// `detail: true` projects have enough documented information for a page.
export const PROJECTS = [
  {
    slug: 'kieni-kiandege-mworoga-maara-road',
    title: 'Kieni Kiandege–Mworoga–Maara Road',
    category: 'Road construction',
    client: 'Kenya Rural Roads Authority (KeRRA)',
    location: 'Kenya',
    period: 'March 2023 – present',
    summary: 'Construction of a 10-kilometre road, delivered under the Kenya Rural Roads Authority.',
    facts: [
      ['Length', '10 km'],
      ['Authority', 'KeRRA'],
      ['Roles', 'Assistant Engineer → Assistant Resident Engineer'],
    ],
    involvement: [
      'March 2023 – June 2024 · Assistant Engineer: worked with senior engineers to oversee design concepts and the implementation of quality work.',
      'From June 2024 · Assistant Resident Engineer: applies Civil 3D road-design skills and management principles on site.',
    ],
    scope: 'Construction of the Kieni Kiandege–Mworoga–Maara Road, a 10-kilometre rural road project.',
    detail: true,
  },
  {
    slug: 'baitul-hikma-academic-block',
    title: 'Baitul-Hikma Academic Block',
    category: 'Structural design · Education',
    client: 'Via Miradita Afrika Limited',
    location: 'Garissa, Kenya',
    period: 'From April 2023',
    summary: 'Structural design of the academic block for Baitul-Hikma Integrated International Group of Schools.',
    facts: [
      ['Discipline', 'Structural design'],
      ['Building type', 'Academic block'],
      ['Location', 'Garissa'],
    ],
    involvement: ['Developed the structural designs for the academic block as a part-time Structural Engineer with Miradita Afrika Limited.'],
    scope: 'Structural design of the Academic Block for Baitul-Hikma Integrated International Group of Schools in Garissa, Kenya.',
    detail: true,
  },
  {
    slug: 'homabay-residential-apartment',
    title: '5-Storey Residential Apartment',
    category: 'Structural design · Residential',
    client: 'Via Duham Solutions and Alma El Mara',
    location: 'Homabay County, Kenya',
    period: 'December 2022 – December 2024',
    summary: 'Complete structural design of a five-storey residential apartment block, including detailing and quantities.',
    facts: [
      ['Storeys', '5'],
      ['Deliverables', 'Design · Detailing · BoQ · BoM'],
      ['Location', 'Homabay County'],
    ],
    involvement: [
      'Worked under a professional engineer to complete the structural design.',
      'Prepared structural detailing.',
      'Prepared the Bill of Quantities and the Bill of Materials.',
    ],
    scope: 'Structural design of a 5-storey residential apartment in Homabay County.',
    detail: true,
  },
  {
    slug: 'meteorological-site-housing',
    title: 'Affordable Housing, Meteorological Site',
    category: 'Housing & civil works',
    client: 'State Department for Housing and Urban Development',
    location: 'Nairobi, Kenya',
    period: 'March 2021 – December 2022',
    summary: 'Proposed affordable housing units and other civil works at the Meteorological Site, Nairobi.',
    facts: [
      ['Programme', 'Affordable housing'],
      ['Role', 'Engineer Trainee'],
      ['Location', 'Nairobi'],
    ],
    involvement: ['Worked with fellow attachees on design, supervision and the entire construction process at the site.'],
    scope: 'Proposed affordable housing units and other civil works at the Meteorological Site, Nairobi.',
    detail: true,
  },
  {
    slug: 'garissa-residential-apartment',
    title: 'Residential Apartment, Garissa',
    category: 'Structural design · Residential',
    client: 'Via Miradita Afrika Limited',
    location: 'Garissa, Kenya',
    period: 'From April 2023',
    summary: 'Structural design of a residential apartment in Garissa.',
    facts: [
      ['Discipline', 'Structural design'],
      ['Building type', 'Residential'],
      ['Location', 'Garissa'],
    ],
    involvement: ['Developed the structural design as a part-time Structural Engineer with Miradita Afrika Limited.'],
    scope: 'Structural design of a residential apartment in Garissa.',
    detail: true,
  },
  { slug: 'garissa-indoor-arena', title: 'Indoor Games Arena', category: 'Structural design', location: 'Garissa' },
  { slug: 'rongai-central-church', title: 'Church — Rongai Central', category: 'Structural design & inspection', location: 'Rongai' },
  { slug: 'sda-church-rongai', title: 'S.D.A. Church, Rongai Town', category: 'Structural', location: 'Kajiado' },
  { slug: 'kisumu-apartment', title: '4-Storey Apartment', category: 'Structural design', location: 'Kisumu County' },
  { slug: 'rongo-apartment', title: '8-Storey Apartment', category: 'Structural design', location: 'Rongo, Migori County' },
];

// ── Professional bodies ──────────────────────────────────────────────────────
export const MEMBERSHIPS = [
  { abbr: 'EBK', name: 'Engineers Board of Kenya', standing: 'Registered Graduate Engineer' },
  { abbr: 'IEK', name: 'The Institution of Engineers of Kenya', standing: 'Graduate Member' },
  { abbr: 'ACEK', name: 'Association of Consulting Engineers of Kenya', standing: 'Future Leaders Member · Secretary, Publication & Research Committee' },
  { abbr: 'ICE', name: 'Institution of Civil Engineers', standing: 'Member' },
  { abbr: 'ASCE', name: 'American Society of Civil Engineers', standing: 'Member' },
  { abbr: 'IAENG', name: 'International Association of Engineers', standing: 'Member' },
  { abbr: 'AAK', name: 'Architectural Association of Kenya — Engineers Chapter', standing: 'Member' },
  { abbr: 'KGBS', name: 'Kenya Green Building Society — Youth Chapter', standing: 'Member' },
];

// ── Capabilities ─────────────────────────────────────────────────────────────
export const CAPABILITIES = [
  {
    no: '01',
    title: 'Structural design',
    text: 'Analysis, design and detailing of multi-storey reinforced-concrete buildings, through to Bills of Quantities and Materials.',
    tools: ['ProtaStructure', 'Prokon', 'Master Series'],
  },
  {
    no: '02',
    title: 'Road design & construction',
    text: 'Road design and site engineering on rural road construction, from design concept to quality of implementation.',
    tools: ['Civil 3D'],
  },
  {
    no: '03',
    title: 'Drafting & modelling',
    text: 'Producing and reading the drawings that carry a design from office to site.',
    tools: ['AutoCAD', 'Autodesk Revit'],
  },
  {
    no: '04',
    title: 'Project management',
    text: 'Planning, scheduling and coordinating delivery with structured and agile methods.',
    tools: ['Microsoft Project', 'Agile', 'Scrum', 'Kanban'],
  },
  {
    no: '05',
    title: 'Site supervision & inspection',
    text: 'Supervision of construction and structural integrity testing of buildings in and around Nairobi.',
    tools: [],
  },
  {
    no: '06',
    title: 'Communication & mentorship',
    text: 'Clear written and oral communication with stakeholders at every level, and a committed mentor.',
    tools: [],
  },
];

// ── Research, conferences & fellowships (verbatim from previous site) ────────
export const RECORD = [
  {
    date: 'Jan – Dec 2024',
    year: '2024',
    type: 'Fellowship',
    title: "The President's Fellowship — Global Peace Foundation",
    text: 'A one-year programme of mentorship and training in peacebuilding, entrepreneurship, climate action and leadership, aimed at creating positive social and economic change in communities across Kenya.',
  },
  {
    date: 'July 2024',
    year: '2024',
    type: 'Paper · Conference',
    title: 'The Role of Self-Healing Concrete in Sustainable Construction',
    venue: 'American Concrete Institute — “24 Hours of Concrete”',
    text: 'Presented key mechanisms that can be employed in concrete batching and casting to reduce crack formation that would otherwise degrade concrete quality in buildings.',
  },
  {
    date: 'October 2023',
    year: '2023',
    type: 'Papers · Convention',
    title: 'Flood Mitigation Strategies in View of Climate Change in Africa',
    venue: '7th World Engineers Convention, Prague, Czech Republic',
    text: 'One of two papers presented: flood risk management and intelligent solutions for managing floods, with a focus on the flood situation in Africa. The second, co-authored with Eng. Clinton Rosana, was “Electric Roads: A Sustainable Engineering Technology.”',
  },
  {
    date: 'May 2023',
    year: '2023',
    type: 'Fellowship',
    title: 'African Royal Leadership Fellowship',
    venue: 'Kigali, Rwanda',
    text: 'Sessions on design thinking, ethical leadership, creative writing, entrepreneurship, data visualisation, social entrepreneurship, public speaking, and business and finance.',
  },
  {
    date: 'March 2023',
    year: '2023',
    type: 'Paper · Conference',
    title: 'Sustainable and Eco-Friendly Green Building Strategies in the Construction Industry',
    venue: 'Ghana Institution of Engineers AGM & Conference 2023',
    text: 'Research paper on sustainable and eco-friendly green building strategies for the construction industry.',
  },
  {
    date: 'Nov – Dec 2022',
    year: '2022',
    type: 'Innovation challenge',
    title: 'SDG Innovation Challenge — Nuru Agritech',
    text: 'Completed the challenge with a team of five innovators from Kenya, Ghana, Cameroon and Nigeria, proposing a start-up connecting suppliers to farmers and consumers and educating them on farm practice and climate change via app, SMS and call centre.',
  },
];

// ── Awards & recognition ─────────────────────────────────────────────────────
// Every fact below is read directly off the certificates, plaques and
// announcement in the photographs. No dates, criteria or claims are added.
export const AWARDS = [
  {
    id: 'she-awards',
    numeral: 'I',
    title: 'SHE Awards',
    facts: [
      ['Year', '2023'],
      ['Category', 'Most Promising Founder of The Year — Under 30'],
      ['Result', 'Winner'],
    ],
    images: [
      {
        ...img('award-she-plaques', [800, 1600], 'Ivy Getanda holding her SHE Awards 2023 plaque for Most Promising Founder of The Year Under 30 alongside her framed Gender Mainstreaming Awards 2023 certificate', { ratio: 1600 / 1200, caption: 'With the SHE Awards 2023 plaque' }),
        cls: 'col-span-12 md:col-span-8',
        sizes: '(min-width: 820px) 44vw, 92vw',
      },
      {
        ...img('award-she-certificate', [640, 1080], 'SHE Awards 2023 certificate congratulating Ivy Getanda for winning Most Promising Founder of The Year Under 30', { ratio: 1080 / 778, caption: 'SHE Awards 2023 winner’s certificate' }),
        cls: 'col-span-12 sm:col-span-9 sm:col-start-4 md:col-span-4 md:col-start-auto md:mt-28',
        sizes: '(min-width: 820px) 22vw, 70vw',
      },
    ],
  },
  {
    id: 'positive-role-model',
    numeral: 'II',
    title: 'Positive Role Model',
    facts: [
      ['Programme', 'Gender Mainstreaming Awards'],
      ['Year', '2023'],
      ['Category', 'Construction Sector'],
      ['Result', '1st'],
    ],
    images: [
      {
        ...img('award-prm-portrait', [640, 960], 'Ivy Getanda smiling at an evening event, holding her framed Gender Mainstreaming Awards 2023 Positive Role Model certificate', { ratio: 960 / 1280, caption: 'On the night, certificate in hand' }),
        cls: 'col-span-12 sm:col-span-6',
        sizes: '(min-width: 820px) 30vw, (min-width: 600px) 46vw, 92vw',
      },
      {
        ...img('award-prm-stage', [640, 1080], 'Ivy Getanda on stage among finalists holding framed certificates, beneath a screen headed Positive Role Model – East Africa', { ratio: 1080 / 1332, caption: 'On stage with the Positive Role Model – East Africa finalists' }),
        cls: 'col-span-12 sm:col-span-6 sm:mt-16',
        sizes: '(min-width: 820px) 30vw, (min-width: 600px) 46vw, 92vw',
      },
      {
        ...img('award-prm-certificate', [298], 'Framed Gender Mainstreaming Awards 2023 certificate awarded to Ivy Getanda: 1st, Construction Sector, Positive Role Model', { ratio: 298 / 331, caption: 'Certificate — 1st, Construction Sector' }),
        cls: 'col-span-8 col-start-3 sm:col-span-4 sm:col-start-2 sm:-mt-8 md:max-w-[298px]',
        sizes: '298px',
      },
    ],
  },
  {
    id: 'country-ambassador',
    numeral: 'III',
    title: 'Kenya Country Ambassador',
    facts: [
      ['Organisation', 'Women in the Built Environment (WITBE)'],
      ['Role', 'Kenya Country Ambassador'],
    ],
    // Ivy's own words, as printed on the announcement.
    quote: 'The Built Environment presents an arena where women are encouraged to excel.',
    images: [
      {
        ...img('award-ambassador', [640, 1080], 'Women in the Built Environment announcement naming Ivy Getanda as Kenya Country Ambassador, with her portrait and statement', { ratio: 1, caption: 'WITBE ambassador announcement' }),
        cls: 'col-span-12 md:col-span-10',
        sizes: '(min-width: 820px) 50vw, 92vw',
      },
    ],
  },
];


// ── Approach (a philosophy, not a documented procedure) ──────────────────────
export const APPROACH = [
  { no: '01', title: 'Understand', text: 'Read the site before the drawing. Define the problem, the constraints and the people the outcome must serve.', parallel: 'Site investigation' },
  { no: '02', title: 'Plan', text: 'Turn intent into scope, sequence, resources and risk — a plan that can be measured against.', parallel: 'Design & quantities' },
  { no: '03', title: 'Coordinate', text: 'Align every stakeholder around one set of drawings: clear roles, clear information, no surprises.', parallel: 'Drawings & approvals' },
  { no: '04', title: 'Execute', text: 'Hold the standard on the ground. Supervise, inspect and solve problems where they appear.', parallel: 'Supervision & testing' },
  { no: '05', title: 'Deliver', text: 'Close out against the plan, account for the outcome, and carry the lessons into the next project.', parallel: 'Handover' },
];

// ── Primary navigation ──
export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
