import React, { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -8, y: -8 });
  const [cursorVariant, setCursorVariant] = useState('default');

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX - 8,
        y: e.clientY - 8 ,
      });
    };

    const mouseDown = () => setCursorVariant('clicked');
    const mouseUp = () => setCursorVariant('default');
    
    const handleLinkHover = () => setCursorVariant('hover');
    const handleLinkLeave = () => setCursorVariant('default');

    window.addEventListener('mousemove', mouseMove);
    window.addEventListener('mousedown', mouseDown);
    window.addEventListener('mouseup', mouseUp);

    const links = document.querySelectorAll('a, button, .interactive');
    links.forEach((link) => {
      link.addEventListener('mouseenter', handleLinkHover);
      link.addEventListener('mouseleave', handleLinkLeave);
    });

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mousedown', mouseDown);
      window.removeEventListener('mouseup', mouseUp);
      
      links.forEach((link) => {
        link.removeEventListener('mouseenter', handleLinkHover);
        link.removeEventListener('mouseleave', handleLinkLeave);
      });
    };
  }, []);

  const variants : Variants ={
    default: {
      x: mousePosition.x-8,
      y: mousePosition.y-8,
      backgroundColor: '#ff2d55',
      height: 168,
      width: 16,
      opacity: 0.5,
    },
    hover: {
      x: mousePosition.x,
      y: mousePosition.y,
      height: 32,
      width: 32,
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
      opacity: 0.8,
      mixBlendMode: 'difference',
    },
    clicked: {
      x: mousePosition.x,
      y: mousePosition.y,
      height: 14,
      width: 14,
      backgroundColor: '#ff2d55',
      opacity: 0.8,
    },
  };

  // Mostrar cursor personalizado solo en el escritorio
  if (typeof window !== 'undefined' && window.innerWidth <= 768) {
    return null;
  }

  return (
    <motion.div
      className="custom-cursor"
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
    />
  );
};

export default CustomCursor;