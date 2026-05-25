'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: 'PHOTOGRAPHY', num: '01', color: 'bg-deep-red', textBase: 'text-deep-red' },
  { title: 'VIDEO SHOOTING', num: '02', color: 'bg-dark-green', textBase: 'text-dark-green' },
  { title: 'EDITING', num: '03', color: 'bg-black', textBase: 'text-black' },
  { title: 'COLOR GRADING', num: '04', color: 'bg-orange', textBase: 'text-orange' },
  { title: 'SOCIAL CONTENT', num: '05', color: 'bg-pink-accent', textBase: 'text-pink-accent' },
  { title: 'COMMERCIAL', num: '06', color: 'bg-gold', textBase: 'text-gold' },
];

export default function Services() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 80,
        opacity: 0,
        rotate: () => Math.random() * 6 - 3,
        stagger: 0.1,
        duration: 1,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 60%',
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-24 bg-black border-b-[8px] border-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="mb-12 md:mb-24 flex flex-col md:flex-row items-start md:items-end justify-between border-b-2 border-cream/20 pb-4">
          <h2 className="font-display text-4xl md:text-8xl text-cream tracking-tighter mix-blend-screen mb-4 md:mb-0">
            ARSENAL<br/><span className="text-outline-cream">SERVICES</span>
          </h2>
          <div className="font-body text-cream text-left md:text-right text-xs md:text-base">
            <span className="bg-orange text-black px-2 py-0.5 md:mr-2 mb-2 md:mb-0 inline-block font-bold">AUTHORIZED PERSONNEL</span>
            <br className="hidden md:block" /><span className="opacity-80 inline-block mt-1 md:mt-0 font-bold">EQUIPMENT & CAPABILITIES</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 cursor-pointer">
          {services.map((svc, i) => (
            <div 
              key={i} 
              className={`service-card relative aspect-[3/4] p-6 md:p-8 flex flex-col justify-between overflow-hidden group border-2 border-cream/10 bg-off-white ${i % 2 !== 0 ? 'md:translate-y-12' : ''}`}
            >
              {/* Tint Overlay */}
              <div className={`absolute inset-0 ${svc.color} mix-blend-multiply opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none z-10`}></div>
              
              {/* Halftone texture */}
              <div className="absolute inset-0 bg-halftone opacity-10 mix-blend-multiply pointer-events-none z-0"></div>
              
              {/* Card framing animation outline */}
              <div className="absolute inset-2 border-2 border-black opacity-0 group-hover:opacity-100 transition-opacity duration-75 scale-95 group-hover:scale-100 ease-out z-20 pointer-events-none"></div>

              {/* Number */}
              <div className="absolute top-4 right-4 bg-black text-cream font-body text-xs px-2 py-1 z-20 border border-black group-hover:bg-cream group-hover:text-black transition-colors">
                ISSUE. {svc.num}
              </div>

              {/* Top abstract icon (Manga styled box) */}
              <div className="w-16 h-16 border-2 border-black relative z-20 bg-cream/50 flex items-center justify-center p-2 group-hover:bg-black group-hover:text-cream transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              
              {/* Main abstract art replacement area */}
              <div className="absolute inset-y-16 inset-x-8 -z-0 opacity-10 group-hover:opacity-30 transition-opacity duration-300">
                <div className={`w-full h-full border-[10px] border-black rounded-full mix-blend-overlay rotate-[35deg] scale-150 transform transition duration-500 group-hover:rotate-[85deg]`}></div>
              </div>

              {/* Title & Desc */}
              <div className="relative z-20 glitch-hover mt-auto pt-16" data-text={svc.title}>
                <h3 className={`font-display text-5xl md:text-6xl ${svc.textBase} leading-[0.8] mix-blend-multiply tracking-tighter`}>
                  {svc.title}
                </h3>
                <div className="mt-4 font-body text-xs text-black/80 font-bold max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden border-t-2 border-black pt-2 bg-cream p-2">
                  STANDARD OPERATION PROCEDURE AUTHORIZED.
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
