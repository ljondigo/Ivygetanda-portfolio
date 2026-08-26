import { useEffect, useState } from 'react';

const PROJECT_LIST = [
  'Construction of Kieni Kiandege–Mworoga–Maara Road: a 10-kilometre road project',
  'Structural design of the Academic Block for Baitul-Hikma Integrated International Group of Schools in Garissa, Kenya',
  'Structural design of a Residential Apartment in Garissa',
  'Structural design of an Indoor Games Arena in Garissa',
  'Structural design and inspection of a church — Rongai Central',
  'S.D.A Church in Rongai Town, Kajiado',
  'Structural design of a 4-storey multistorey apartment in Kisumu County',
  'Structural design of a 5-storey residential apartment in Homabay County',
  'Structural design of an 8-storey apartment in Rongo, Migori County',
  'Proposed affordable housing units and other civil works at the Meteorological Site, Nairobi',
];

const GALLERY = [
  { src: '/images/projectpic1.jpeg', alt: 'Construction site — road works' },
  { src: '/images/projectpic2.jpeg', alt: 'Construction site — structural works' },
  { src: '/images/projectpic3.jpeg', alt: 'Construction site — site supervision' },
  { src: '/images/projectpic4.jpeg', alt: 'Construction site — building works' },
  { src: '/images/projectpic5.jpeg', alt: 'Construction site — foundation works' },
  { src: '/images/projectpic6.jpeg', alt: 'Construction site — finished structure' },
];

function Projects() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (activeImage === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveImage(null);
      if (e.key === 'ArrowRight') setActiveImage((i) => (i + 1) % GALLERY.length);
      if (e.key === 'ArrowLeft') setActiveImage((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeImage]);

  return (
    <div id="projects" className="bg-navy scroll-mt-20 flex flex-col items-center py-16 px-4">
      <h2 className="text-white text-3xl font-bold mb-2">
        My <span className="text-accent">Projects</span>
      </h2>
      <p className="text-muted text-sm sm:text-base mb-10">Selected engineering and design work</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-5xl">
        {PROJECT_LIST.map((project) => (
          <div
            key={project}
            className="bg-navy-light rounded-lg p-4 border border-white/5 hover:border-accent/40 transition-colors"
          >
            <p className="text-muted font-medium sm:text-base text-sm leading-relaxed">{project}</p>
          </div>
        ))}
      </div>

      <h3 className="text-accent text-2xl font-bold mt-16 mb-6">Gallery</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-6xl">
        {GALLERY.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActiveImage(i)}
            aria-label={`View ${img.alt} in full size`}
            className="group relative rounded-md overflow-hidden focus-visible:ring-2 focus-visible:ring-accent"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-[260px] object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors" />
          </button>
        ))}
      </div>

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center px-4"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setActiveImage(null)}
            aria-label="Close image viewer"
            className="absolute top-6 right-6 text-white text-3xl leading-none hover:text-accent"
          >
            &times;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage((i) => (i - 1 + GALLERY.length) % GALLERY.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 text-white text-4xl hover:text-accent"
          >
            &#8249;
          </button>
          <img
            src={GALLERY[activeImage].src}
            alt={GALLERY[activeImage].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-md shadow-2xl"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage((i) => (i + 1) % GALLERY.length);
            }}
            aria-label="Next image"
            className="absolute right-4 md:right-8 text-white text-4xl hover:text-accent"
          >
            &#8250;
          </button>
        </div>
      )}
    </div>
  );
}

export default Projects;
