import React, { useState } from 'react';

function About() {
  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="bg-[#757571] grid grid-cols-1 items-center justify-center gap-6 py-4 px-4 md:px-4">
      
      <div className='flex flex-col lg:flex-row p-4 items-center'>
        {/* Profile Image */}
      <div className="w-full mt-8 max-w-xs md:max-w-sm flex justify-center">
        <img
          src="/images/profilepic1.jpeg"
          alt="profile"
          className="rounded-full object-cover w-[280px] h-[280px] ring-4 ring-[#08DADA]"
        />
      </div>

      {/* Text Content */}
      <div className="w-full mt-4 md:max-w-2xl text-center mx-4s md:text-left">
        <h2 id="about" className="text-[#C2C2C2] text-3xl font-bold mb-4">About <span className='text-[#08DADA]'>Me</span></h2>
        <h3 className="text-[#08DADA] text-xl font-bold">Graduate Civil Engineer</h3>
        <p className="text-white font-semibold mb-4 mt-4 text-sm sm:text-base">
            <ul className='list-disc px-8 text-justify'>
                <li>Graduate Engineer of the Engineers Board of Kenya (EBK)</li>
                <li>Graduate Member of The Institution of Engineers of Kenya (IEK).</li>
                <li>Future Leaders Member of The Association of Consulting Engineers of Kenya (ACEK)</li>
                <li>Secretary of the Association of Consulting Engineers (ACEK) Publication and Research Committee.</li>
                <li>Member of the Architectural Association of Kenya (AAK) –Engineers Chapter.</li>
                <li> Member of the American Society of Civil Engineers (ASCE).</li>
                <li>Member of the Institution of Civil Engineers (ICE).</li>
                <li>Member of The International Association of Engineers (IAENG).</li>
                <li>Member of the Kenya Green Building Society (Youth Chapter) </li>
                <li>Computer literate with effective written and oral communication skills.</li>
                <li>Technical skills in structural design, road design and analysis software. 
                    (ProtaStructure, Prokon, Master series, Civil 3D, Drafting software-AutoCAD)</li>
                <li>Passionate about mentorship.</li>
            </ul>
        </p>

        </div>
      </div>


      <div className='flex flex-col items-center justify-center text-justify'>
        <button
          onClick={handleToggle}
          className="bg-[#08DADA] text-white px-6 py-2 rounded-lg font-semibold hover:ring-2 hover:ring-white transition"
        >
          {showMore ? 'See Less' : 'See More'}
        </button>

        {showMore && (
          <div className="container mt-4 text-left flex flex-col items-center w-1/2">
            <h3 className="text-[#C2C2C2] text-2xl font-bold mt-2">Experience</h3>

            {/* Job 1 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4">Assistant Resident Engineer</h4>
            <h5 className="text-white font-semibold">
              Kenya Rural Roads Authority (KeRRA)Construction of Kieni Kiandege- Mworoga – Maara Road <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">June 2024 – Present</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Applies Road Design using Civil 3D software skills and management principles at the work site
            </p>

             {/* Job 2 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4">Assistant Engineer</h4>
            <h5 className="text-white font-semibold">
              Kenya Rural Roads Authority (KeRRA)Construction of Kieni Kiandege- Mworoga – Maara Road <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">March 2023 – June 2024</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Working with senior engineers to oversee the design of concepts and implementation of
             quality work. 
            </p>

            {/* Job 3 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4">Structural Engineer- Part Time</h4>
            <h5 className="text-white font-semibold">
              Miradita Afrika Limited  <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">April 2023- to date</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Developing structural designs for academic Block for Baitul-Hikma Integrated international 
             Group of Schools and a residential apartment in Garissa- Kenya. Continues to conduct structural integrity
             tests for constructions in and around Nairobi.
            </p>

            {/* Job 4 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4">Structural Engineer- Part Time</h4>
            <h5 className="text-white font-semibold">
              Duham Solutions and Alma El Mara  <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">December 2022– December 2024</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Worked under a professional engineer to complete structural design of a 5-storey residential 
             apartment in Homabay County. Also, did the detailing of the structural details and 
             preparation of the Bill of Quantities and Bill of Materials.
            </p>

            {/* Job 5 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4"> Engineer Trainee </h4>
            <h5 className="text-white font-semibold">
              State Department for Housing and Urban Development <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">March 2021–December 2022</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Worked with fellow attachee to design, supervision, and the entire construction process at 
             the Meteorological Site, Nairobi
            </p>

             {/* Job 6 */}
            <h4 className="text-[#08DADA] text-xl font-bold mt-4"> Customer Service Representative</h4>
            <h5 className="text-white font-semibold">
              Horizon Contact Centers, Customer Service Representative Multichoice Outbound- GoTv and 
              DSTV <span className="text-[#08DADA] font-bold">Kenya</span>
            </h5>
            <h5 className="text-[#061127] font-bold indent-4">January 2017- August 2017</h5>
            <p className="text-white mt-2 text-sm sm:text-base">
             Contacting designated clients with a target to enroll them in different campaigns for Multichoice Kenya and
             increasing sales by enrolling designated Clients.
            </p>
           
           <div>
             <h3 className="text-[#08DADA] text-2xl font-bold mt-2 ">Tools and Software:</h3>
             <h4 className="text-[#C2C2C2] text-xl font-bold mt-2" >Engineering:</h4>
             <ul className='text-[#061127] font-medium indent-4'>
                <li>AutoCAD</li>
                <li>Civil 3D</li>
                <li>Prota Structure</li>
                <li>Autodesk Revit</li>
             </ul>
             <h4 className="text-[#C2C2C2] text-xl font-bold mt-2" >Project Management:</h4>
             <ul className='text-[#061127] font-medium indent-4'>
                <li>Microsoft Project</li>
                <li>Agile Project Management</li>
                <li>Kanban</li>
                <li>Scrum</li>
             </ul>
            
          </div>
          </div>
          
        )}
      </div>
    
      
    </div>
  );
}

export default About;
