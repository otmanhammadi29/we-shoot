'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo('.mobile-nav-item', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] mix-blend-difference pointer-events-auto text-cream">
        <div className="border border-[#fa680b] max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6 flex justify-between items-center">
          
          {/* Logo / Left */}
          <div className="flex items-center space-x-2 md:space-x-4 cursor-pointer group">
            <div className="w-8 h-8 bg-cream text-black flex items-center justify-center font-display text-xl leading-none group-hover:bg-orange transition-colors">
              W
            </div>
            <span className="font-display text-2xl md:text-3xl tracking-widest uppercase hidden md:block mt-1">
              WE_SHOOT
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 font-body text-xs font-bold tracking-widest">
            <a href="#" className="hover:text-orange transition-colors border-b-2 border-transparent hover:border-orange pb-1">ARCHIVES</a>
            <a href="#" className="hover:text-orange transition-colors border-b-2 border-transparent hover:border-orange pb-1">SERVICES</a>
            <a href="#" className="hover:text-orange transition-colors border-b-2 border-transparent hover:border-orange pb-1">CLIENTS</a>
            <a href="#" className="border-2 border-cream px-4 py-1 hover:bg-cream hover:text-black transition-colors">DIRECT_LINE</a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden w-10 h-10 border-2 border-cream flex items-center justify-center bg-black/50 backdrop-blur-sm relative z-[101]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} className="text-black mix-blend-normal" /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-cream text-black z-[100] flex flex-col justify-center px-8">
          <div className="absolute inset-0 bg-halftone opacity-10 mix-blend-multiply pointer-events-none"></div>
          <div className="absolute top-6 left-6 font-body text-[10px] font-bold">PROD_UNIT_77 // MOBILE_NAV</div>
          
          <div className="flex flex-col space-y-6 font-display text-5xl sm:text-6xl uppercase tracking-tighter relative z-10">
            {['Archives', 'Services', 'Manifesto', 'Direct Line'].map((item, i) => (
              <a 
                key={i} 
                href="#" 
                className="mobile-nav-item border-b-4 border-black pb-2 hover:text-orange hover:border-orange transition-colors w-max"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="mobile-nav-item mt-12 font-body text-[10px] sm:text-xs font-bold border-[3px] border-black p-4 w-max relative z-10 bg-off-white">
            <div className="text-deep-red mb-2 border-b-2 border-black pb-1">STATUS: SECURE</div>
            <div>STUDIO@WESHOOT.CF</div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute bottom-12 right-4 w-32 h-32 rounded-full border border-dashed border-red-500 opacity-20 flex items-center justify-center rotate-45 pointer-events-none">
             <div className="font-body text-red-500 text-sm font-bold">NO.1</div>
          </div>
        </div>
      )}
    </>
  );
}
