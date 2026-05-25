'use client';

import { useEffect, useState } from 'react';

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setHidden(false);
    const handleMouseLeave = () => setHidden(true);

    window.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className="fixed pointer-events-none z-[10000] mix-blend-difference hidden md:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="w-8 h-8 relative">
        {/* Crosshair / Viewfinder style */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cream"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cream"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cream"></div>
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cream"></div>
        <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-pink-accent transform -translate-x-1/2 -translate-y-1/2 rounded-none"></div>
      </div>
    </div>
  );
}
