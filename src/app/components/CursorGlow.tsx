import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Detectar hover sobre elementos interativos
      const target = e.target as HTMLElement;
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.tagName === 'A' ||
                           target.closest('button') !== null ||
                           target.closest('a') !== null;
      setIsHovering(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Main Cursor Glow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-screen hidden md:block"
        style={{
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.8 : 0.4,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="w-[300px] h-[300px] bg-gradient-radial from-[#FFC400]/20 via-[#0A3D91]/10 to-transparent rounded-full blur-2xl" />
      </motion.div>
      
      {/* Secondary Smaller Glow */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-screen hidden md:block"
        style={{
          left: mousePosition.x - 25,
          top: mousePosition.y - 25,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      >
        <div className="w-[50px] h-[50px] bg-[#FFC400]/30 rounded-full blur-xl" />
      </motion.div>
    </>
  );
}
