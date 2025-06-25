import React from 'react'

function Projects() {
  return (
    <div className='bg-[#061127] flex flex-col items-center'>

        <h2 id="projects" className='text-white text-3xl font-bold mt-6'>My <span className='text-[#08DADA]'>Projects</span></h2>
        
        <div className='grid grid-cols-2 gap-3 mt-4 mb-4 cursor-pointer p-4'>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Construction of Kieni Kiandege- Mworoga -Maara Road: a 10-kilometre road project </h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural design of the Academic Block for Baitul-Hikma Integrated international Group of Schools in Garissa- Kenya </h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural design of a Residential Apartment in Garissa</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural design of an Indoor games arena in Garissa</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural design and Inspection of a church- Ronkai Central</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>S.D.A Church in Rongai Town, Kajiado</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural Design of a 4 - Multistorey apartment in Kisumu County</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural design of a 5 - storey residential apartment in Homabay County</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Structural Design of an 8 - storey apartment in Rongo, Migori county</h4>
            <h4 className='text-[#C2C2C2] font-semibold mt-4 px-4 sm:text-base text-sm'>Proposed Affordable Housing Units and Other Civil Works at the Meteorological Site, Nairobi</h4>

        </div>
        <h4 id="projects" className='text-[#08DADA] text-2xl font-bold mt-6'>Gallery</h4>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-4 mb-4 cursor-pointer'>

            <a href="#">
            <img src="/images/projectpic1.jpeg" alt="constructionsite1"
             className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
             duration-300 ease-in-out transform hover:scale-105 hover:brightness-110'/></a>
            <a href='#'>
            <img src="/images/projectpic2.jpeg" alt="constructionsite2" 
            className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
            duration-300 ease-in-out transform hover:scale-105 hover:brightness-110' /></a>

            <a href='#'>
            <img src="/images/projectpic3.jpeg" alt="constructionsite3" 
            className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
            duration-300 ease-in-out transform hover:scale-105 hover:brightness-110' /></a>

            <a href='#'>
            <img src="/images/projectpic4.jpeg" alt="constructionsite4" 
            className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
            duration-300 ease-in-out transform hover:scale-105 hover:brightness-110' /></a>

            <a href='#'>
            <img src="/images/projectpic5.jpeg" alt="constructionsite5" 
            className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
            duration-300 ease-in-out transform hover:scale-105 hover:brightness-110' /></a>

            <a href='#'>
            <img src="/images/projectpic6.jpeg" alt="constructionsite6" 
            className='rounded-md w-full h-[280px] object-cover p-2 transition-transform 
            duration-300 ease-in-out transform hover:scale-105 hover:brightness-110' /></a>

            
        </div>
        
        </div>
  )
}

export default Projects