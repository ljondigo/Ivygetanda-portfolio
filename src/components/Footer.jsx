import React from 'react';

function Footer() {
  return (
    <footer className="bg-[#757571] text-[#061127] px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        {/* profile */}
        <div className="flex justify-center md:justify-start">
          <img
            src="/images/profilepic2.jpeg"
            alt="profilepic"
            className="h-16 w-16 rounded-full object-cover"
          />
        </div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row items-center gap-6 text-sm font-bold">
          <a
            href="#projects"
            className="hover:text-white transition duration-300"
          >
            Home
          </a>
          <a
            href="#home"
            className="hover:text-white transition duration-300"
          >
            Projects
          </a>
          <a
            href="#researches"
            className="hover:text-white transition duration-300"
          >
            Researches
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-end gap-4">
          <img src="/icons/Facebook.png" alt="Facebook" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
          <img src="/icons/LinkedIn.png" alt="LinkedIn" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
          <img src="/icons/ResearchGate.png" alt="ResearchGate" className="w-7 h-7 hover:ring-2 hover:ring-[#08DADA]" />
          <img src="/icons/Twitter.png" alt="Twitter" className="w-8 h-8 hover:ring-2 hover:ring-[#08DADA]" />
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-6 text-center text-xs sm:text-sm text-[#08DADA]">
        <p className='text-sm font-medium'>Crafted by leondigo</p>
        <p className='text-sm font-medium'> © Copyright 2025 ilaxstudio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
