import Hero from '../sections/Hero';
import About from '../sections/About';
import Disciplines from '../sections/Disciplines';
import Foundation from '../sections/Foundation';
import Approach from '../sections/Approach';
import Experience from '../sections/Experience';
import FieldRecord from '../sections/FieldRecord';
import Projects from '../sections/Projects';
import Capabilities from '../sections/Capabilities';
import Record from '../sections/Record';
import Awards from '../sections/Awards';
import Outlook from '../sections/Outlook';
import Contact from '../sections/Contact';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function Home() {
  useDocumentMeta({
    title: 'Ivy Mwango Getanda | Civil Engineer & Project Manager',
    description:
      'Ivy Mwango Getanda — Graduate Civil Engineer (EBK) and Project Manager in Kenya. Road construction, structural design and housing projects, research, and an engineering approach to project delivery.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <div className="flow-root bg-paper">
        <Disciplines />
      </div>
      <About />
      <Foundation />
      <Approach />
      <Experience />
      <FieldRecord />
      <Projects />
      <Capabilities />
      <Record />
      <Awards />
      <Outlook />
      <Contact />
    </>
  );
}
