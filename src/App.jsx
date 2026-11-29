import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';
import NotFound from './pages/NotFound';

/** On route change: scroll to the hash target if present, otherwise to top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lastPath = useRef(null);
  useEffect(() => {
    // Same-page hash changes are native in-page anchors: let the browser's
    // smooth scroll handle them.
    const routeChanged = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (!routeChanged) return;
    if (hash) {
      // Jump (not smooth-scroll) once the route has rendered, then re-align
      // after web fonts settle, since they can shift section offsets.
      const id = decodeURIComponent(hash.slice(1));
      const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
      requestAnimationFrame(go);
      document.fonts?.ready.then(go);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-teal" />;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
