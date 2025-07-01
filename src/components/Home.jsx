import React, {useState} from 'react';
import { TypeAnimation } from 'react-type-animation';

function Home() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  return (
    <div className="w-full  bg-[#061127] py-10">
      
      <div className="container mx-auto px-4 flex flex-wrap justify-between items-start md:items-center">
        <h3 className="text-[#08DADA] font-bold text-xl">Portfolio</h3>

        <button onClick = {toggleMenu} id="menu-btn" className="md:hidden text-white focus:outline-none">
       <img 
        src={isMenuOpen ? "/icons/open-menu.png" : "/icons/close-menu.png"}
       alt="harmburger" className="w-8 h-8" />
      </button>

        <nav className="w-full md:w-auto hidden md:flex">
          <ul className="text-[#C2C2C2] flex flex-col  md:flex-row mt-4 md:mt-0 gap-2 md:gap-6">
            <a href="#home" className="text-[#C2C2C2] hover:text-[#08DADA] font-bold">Home</a>
            <a href="#about" className="text-[#C2C2C2] hover:text-[#08DADA] font-bold">About Me</a>
             <a href="#projects" className="text-[#C2C2C2] hover:text-[#08DADA] font-bold">Projects</a>
            <a href="#services" className="text-[#C2C2C2] hover:text-[#08DADA] font-bold">Researches</a>
            <a href="#contact" className="text-[#C2C2C2] hover:text-[#08DADA] font-bold">Contact</a>
          </ul>
        </nav>

        <div
          className={`fixed top-0 left-0 h-full w-2/3 bg-[#061127] text-white z-40 transform transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}
        >
          <ul className="flex flex-col mt-20 gap-4 pl-6  fix text-[#C2C2C2]">
            <a href="#home" className="font-bold hover:text-white" onClick={toggleMenu}>Home</a>
            <a href="#about" className="font-bold hover:text-white" onClick={toggleMenu}>About Me</a>
            <a href="#services" className="font-bold hover:text-white" onClick={toggleMenu}>Projects</a>
            <a href="#projects" className="font-bold hover:text-white" onClick={toggleMenu}>Researches</a>
            <a href="#contact" className="font-bold hover:text-white" onClick={toggleMenu}>Contact</a>
          </ul>
        </div>

      </div>

      
      <div className="flex flex-col-reverse md:flex-row items-start mx-auto px-4 md:px-6 py-6">
      
       
         <div className="text-left w-full md:w-1/2 mb-10 md:mb-0">
          <h3 className="text-white hover:text-[#08DADA] text-3xl sm:text-4xl md:text-5xl mb-6">
            Hello It's Me
          </h3>
          <h2 className="text-[#C2C2C2] text-4xl sm:text-4xl md:text-5xl font-bold mb-6 mt-4">
            Ivy Mwango Getanda
          </h2>

          <TypeAnimation
            sequence={[
              'I am a Graduate Civil Engineer',
              1000,
              '',
              500,
              'a Technical Researcher',
              500,
              'and a Passionate Mentor',
              500,
              'I design, implement, supervise and,',
              500,
              'evaluate innovative engineering projects',
              1000,
              '',
            ]}
            wrapper="h4"
            cursor
            repeat={Infinity}
            style={{ fontSize: '1.5rem', color: '#08DADA', fontWeight: 'bold' }}
          />

          <p className="text-[#C2C2C2] font-semibold text-justify mt-6 mb-4 sm:text-base text-sm">
            A registered Graduate Engineer with the Engineers Board of Kenya (EBK), equipped with a 
            solid academic foundation in engineering principles and a strong commitment to
            professional growth. Demonstrates hands-on experience in designing, implementing, and
            evaluating engineering projects while adhering to industry standards and safety regulations.
            Possesses excellent problem-solving skills, analytical thinking, and a keen eye for detail,
            enabling the successful execution of complex technical assignments. Proven ability to work
            collaboratively in multidisciplinary teams and communicate effectively with stakeholders at
            all levels.

          </p>

          {/* Social Icons and CV Button */}
          <div className="flex flex-wrap items-center gap-4 mt-6 md:flex-row">
            <a href="https://x.com/getandaivy?t=ZCLI0tWizkTD0Kl2DBmKOQ&s=09">
              <img src="/icons/Twitter.png" alt="Twitter" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
            </a>
            <a href="https://www.facebook.com/share/1BQX2C3tzD/">
              <img src="/icons/Facebook.png" alt="Facebook" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
            </a>
            <a href="https://www.researchgate.net/profile/Ivy-Getanda">
            <img src="/icons/ResearchGate.png" alt="researchgate" className="w-7 h-7 hover:ring-2 hover:ring-[#08DADA]" />
            </a>
            <a href="https://bit.ly/43u54Uo">
              <img src="/icons/LinkedIn.png" alt="LinkedIn" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
            </a>
            <a href="https://drive.google.com/drive/folders/1Aeg-TSFQbGfnNeGxOCMATrnojStefQpc">
              <button className="bg-[#08DADA] text-white px-4 py-2 rounded-lg font-semibold hover:ring-2 hover:ring-white transition">
                Download CV
              </button>
            </a>
          </div>
        </div>
        

        {/* Profile Image */}
        <div className="hidden md:flex w-full md:w-1/2 justify-center mt-4">
          <img
            src="/images/profilepic1.jpeg"
            alt="profile"
            className="rounded-full object-cover w-[280px] h-[280px] md:w-[380px] md:h-[380px] mb-4 md:mb-0"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
