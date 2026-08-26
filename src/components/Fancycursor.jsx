import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MotionDot = motion.div;

function FancyCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = (e) => {
      const target = e.target;
      setIsHovering(Boolean(target.closest('a, button, input, textarea, .cursor-hover')));
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <MotionDot
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden sm:block mix-blend-difference"
      animate={{
        x: position.x - 10,
        y: position.y - 10,
        scale: isHovering ? 1.8 : 1,
        backgroundColor: isHovering ? '#C2C2C2' : '#08DADA',
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 28,
      }}
      style={{
        width: 18,
        height: 18,
        borderRadius: '50%',
        opacity: 0.8,
      }}
    />
  );
}


export default FancyCursor;
