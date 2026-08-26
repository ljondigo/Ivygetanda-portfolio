import { useState } from 'react';

const ENTRIES = [
  {
    title: "The President's Fellowship by the Global Peace Foundation",
    date: 'December 2024',
    text: "The President's Fellowship by the Global Peace Foundation — a one-year programme held from January 2024 to December 2024. The program focused on mentorship and training in peacebuilding, entrepreneurship, climate action, and leadership. It equipped me with the skills and knowledge to create positive social and economic change in my community and across Kenya.",
  },
  {
    title: 'The Role of Self-Healing Concrete in Sustainable Construction',
    date: 'July 2024',
    text: 'Presented a research paper during the American Concrete Institute Conference themed "24 Hours of Concrete." The presentation was titled "The Role of Self-Healing Concrete in Sustainable Construction," focusing on key mechanisms that can be employed in concrete batching and casting to reduce crack formation that may further degrade concrete quality in buildings.',
  },
  {
    title: 'Flood Mitigation Strategies in View of Climate Change in Africa',
    date: 'October 2023',
    text: 'Contributed to reshaping our world by presenting two papers at the 7th World Engineers Convention in Prague, Czech Republic. The first paper, "Flood Mitigation Strategies in View of Climate Change in Africa," emphasized flood risk management and intelligent solutions for managing floods, with a special focus on the current flood situation in Africa. The second, co-authored with Eng. Clinton Rosana, was titled "Electric Roads: A Sustainable Engineering Technology."',
  },
  {
    title: 'African Royal Leadership Fellowship held in Kigali',
    date: 'May 2023',
    text: 'Took part in the African Royal Leadership Fellowship held in Kigali, Rwanda. The fellowship offered a rich program consisting of engaging sessions on design thinking, ethical leadership, creative writing, entrepreneurship, data visualization design, social entrepreneurship, public speaking masterclass, business and finance masterclass, and a design thinking symposium.',
  },
  {
    title: 'Sustainable and Eco-Friendly Green Building Strategies in the Construction Industry',
    date: 'March 2023',
    text: 'Presented a research paper at the Ghana Institution of Engineers AGM and Conference 2023, titled "Sustainable and Eco-Friendly Green Building Strategies in the Construction Industry."',
  },
  {
    title: 'SDG Innovation Challenge: Nuru Agritech',
    date: 'November 2022 – December 2022',
    text: 'Participated in and successfully completed the SDG Innovation Challenge 2022 with a team of five innovators from Kenya, Ghana, Cameroon and Nigeria. The proposed innovation, Nuru Agritech, is a start-up connecting suppliers to farmers and consumers while educating them on best farm practices and climate change through a mobile application, SMS, and a call center.',
  },
];

function ResearchCard({ entry }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-navy text-center shadow-card rounded-lg p-6 flex flex-col">
      <h3 className="text-accent text-xl font-bold mb-2">{entry.title}</h3>
      <div className="flex flex-col items-center justify-center gap-1 mb-3">
        <img src="/icons/calendar-solid.svg" alt="" aria-hidden="true" className="w-4 h-4" />
        <p className="text-muted text-xs">{entry.date}</p>
      </div>
      <p className={`text-white text-justify text-sm sm:text-base flex-1 ${expanded ? '' : 'line-clamp-4'}`}>
        {entry.text}
      </p>
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="bg-accent text-navy px-6 py-2 mt-4 rounded-lg font-semibold hover:bg-accent-dark transition self-center"
      >
        {expanded ? 'Show Less' : 'Read More'}
      </button>
    </div>
  );
}

function Researches() {
  return (
    <div id="researches" className="bg-surface scroll-mt-20 flex flex-col items-center px-4 py-16">
      <h2 className="text-ink text-3xl font-bold mb-10">
        Researches & <span className="text-accent-dark">Conferences</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
        {ENTRIES.map((entry) => (
          <ResearchCard key={entry.title} entry={entry} />
        ))}
      </div>
    </div>
  );
}

export default Researches;
