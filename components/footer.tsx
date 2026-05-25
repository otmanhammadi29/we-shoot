'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const container = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.footer-badge', {
        rotate: 360,
        repeat: -1,
        duration: 25,
        ease: 'linear'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={container} className="relative w-full bg-black text-cream border-t-[12px] border-black overflow-hidden select-none">
      {/* Texture */}
      <div className="absolute inset-0 bg-halftone opacity-10 mix-blend-multiply pointer-events-none"></div>
      <div className="absolute inset-0 scanlines opacity-30 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Logo / Brand */}
          <div className="md:col-span-5 flex flex-col relative">
            {/* Tape Detail */}
            <div className="absolute -top-4 -left-4 w-16 h-6 md:w-24 md:h-8 tape-strip transform -rotate-3 z-0"></div>

            <div className="w-max bg-dark-green text-cream px-2 py-0.5 text-[10px] md:text-xs font-bold font-body mb-2 relative z-10">PROD_UNIT_77</div>
            <h2 className="font-display text-5xl sm:text-6xl md:text-8xl tracking-tighter uppercase relative leading-[0.8] z-10">
              <span className="absolute inset-0 text-outline-cream opacity-30 translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2">WE SHOOT</span>
              <span className="relative z-10">WE SHOOT</span>
            </h2>
            <p className="font-body text-[10px] md:text-sm text-orange tracking-widest mt-4 md:mt-6 max-w-sm font-bold">
              RAW. CINEMATIC. UNFILTERED.<br />
              <span className="text-pink-accent">EVERY FRAME IS A STATEMENT.</span>
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-4 flex flex-col space-y-4 font-display text-4xl uppercase relative z-10">
            {['Archives', 'Services', 'Clients', 'Direct_Line'].map((link, i) => (
              <a key={i} href="#" className="w-max group flex items-center relative">
                <span className="text-[10px] text-pink-accent font-body font-bold mr-4 block w-8">CH-0{i+1}</span>
                <span className="group-hover:text-orange transition-colors">{link}</span>
                <div className="absolute -bottom-1 left-12 w-0 h-1 bg-deep-red group-hover:w-full transition-all duration-300"></div>
              </a>
            ))}
          </div>

          {/* Socials / Contact */}
          <div className="md:col-span-3 flex flex-col relative z-20 mt-8 md:mt-0">
            
            {/* Hovering Sticker */}
            <div className="footer-badge absolute -top-8 -right-2 md:-top-12 md:-right-4 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gold text-black flex items-center justify-center text-center p-1 md:p-2 border-2 border-black z-30 shadow-xl opacity-90 pointer-events-none">
              <span className="text-[6px] md:text-[8px] font-display leading-none uppercase tracking-widest">CERTIFIED UNDERGROUND ©2004</span>
            </div>

            <div className="font-body text-[10px] md:text-xs border-[3px] border-cream p-4 md:p-6 relative bg-black/80 backdrop-blur-sm w-4/5 md:w-full">
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-deep-red text-cream flex items-center justify-center text-[10px] italic font-bold border-2 border-black">HQ</div>
              <ul className="space-y-4 mt-2">
                <li><a href="#" className="hover:text-orange transition-colors tracking-widest block font-bold">INSTAGRAM</a></li>
                <li className="border-t-2 border-cream/20 pt-4"><a href="#" className="hover:text-orange transition-colors tracking-widest block font-bold">X / TWITTER</a></li>
                <li className="border-t-2 border-cream/20 pt-4"><a href="#" className="hover:text-orange transition-colors tracking-widest block font-bold">VIMEO_ARCHIVE</a></li>
              </ul>
            </div>
          </div>

        </div>

        <div className="mt-20 md:mt-32 border-t-4 border-orange pt-4 md:pt-6 flex flex-col md:flex-row justify-between items-start md:items-center font-body text-[8px] md:text-sm font-bold">
          <div className="mb-4 md:mb-0 opacity-70">
            © 2004 RAW.SYSTEMS<br/>ALL RIGHTS RESERVED
          </div>
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 text-left items-start md:items-center">
            <span className="bg-orange text-black px-2 py-1 font-bold inline-block">APPROVED BY THE CODE AUTHORITY</span>
            <span className="opacity-70 inline-block mt-1 md:mt-0">MARK_00: L-P-S</span>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical strip */}
      <div className="absolute right-4 top-0 bottom-0 w-8 hidden md:flex flex-col justify-between items-center py-8 opacity-20 pointer-events-none">
        <div style={{ writingMode: 'vertical-rl' }} className="font-display tracking-[0.3em] uppercase rotate-180 text-xl text-cream">
          ISSUE NO. 001
        </div>
        <div className="h-full w-[2px] bg-cream my-4 block"></div>
      </div>
    </footer>
  );
}
