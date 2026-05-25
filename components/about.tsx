'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.about-img', {
        x: -50,
        opacity: 0,
        rotate: -10,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        }
      });
      
      gsap.from('.about-reveal', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-24 md:py-40 bg-cream text-black overflow-hidden border-b-[8px] border-black">
      
      {/* Background stamp */}
      <div className="absolute top-1/2 left-[-20%] md:left-1/4 -translate-y-1/2 font-display text-[120px] md:text-[400px] text-black/[0.03] pointer-events-none z-0 whitespace-nowrap">
        NO. 001
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-12 items-center relative z-10">
        
        {/* Left: Image Block */}
        <div className="md:col-span-5 about-img relative aspect-[4/5] md:aspect-[3/4] w-full max-w-xs md:max-w-md mx-auto md:mx-0 rotate-[-2deg] bg-off-white p-3 md:p-5 shadow-[8px_8px_0_rgba(10,10,8,1)] border-2 border-black">
          <div className="absolute -top-4 -right-4 w-24 h-8 tape-strip rotate-[15deg] z-20"></div>
          <div className="absolute -bottom-4 -left-4 w-24 h-8 tape-strip rotate-[-5deg] z-20"></div>
          
          <div className="relative w-full h-full bg-dark-green overflow-hidden border border-black">
            <Image 
              src="https://picsum.photos/seed/about2/800/1000"
              alt="Studio portrait"
              fill
              className="object-cover mix-blend-multiply grayscale contrast-125 hover:grayscale-0 transition duration-700"
            />
            <div className="absolute inset-0 bg-halftone opacity-40 mix-blend-overlay pointer-events-none"></div>
          </div>
          
          <div className="absolute bottom-4 right-6 bg-black text-cream px-2 py-1 font-body text-[10px] tracking-widest z-10 border border-cream/20">
            FIG 1. // ON SET
          </div>
        </div>

        {/* Right: Text Block */}
        <div className="md:col-span-7 relative flex flex-col space-y-6 md:pl-10">
          <div className="about-reveal w-max px-4 py-1.5 bg-deep-red text-cream font-subheading tracking-[0.3em] text-xs shadow-md border border-black transform rotate-1">
            EDITORIAL
          </div>
          
          <h2 className="about-reveal font-display text-5xl md:text-[110px] leading-[0.85] tracking-tighter mix-blend-multiply text-black -ml-1 md:-ml-2 z-10">
            WE DON&apos;T MAKE ADS.<br/>
            <span className="text-orange relative inline-block">
              <span className="absolute inset-0 text-outline-black opacity-30 blur-[2px] translate-x-1 translate-y-1">WE MAKE CULTURE.</span>
              <span className="relative z-10">WE MAKE CULTURE.</span>
            </span>
          </h2>
          
          <p className="about-reveal font-body text-base md:text-xl leading-relaxed text-black/80 max-w-lg mt-6 border-l-2 border-black pl-4">
            We are a collective of visual insurgents. Forged in underground zines and polished in commercial studios, we bring raw cinematic texture to every frame.
          </p>
          
          <div className="about-reveal py-4 my-8 relative">
            <div className="absolute -left-6 top-0 text-deep-red font-display text-8xl opacity-20">&quot;</div>
            <p className="font-display text-4xl md:text-6xl text-outline-black tracking-wide ml-4">
              EVERY FRAME<br/>TELLS THE TRUTH.
            </p>
          </div>
          
          <div className="about-reveal grid grid-cols-2 gap-4 border-t-4 border-black pt-6 font-body text-xs md:text-sm text-black">
             <div>
               <strong className="text-deep-red block mb-2 text-lg tracking-wider bg-black text-cream w-max px-2">FOUNDED</strong>
               <div className="opacity-80">2020 / TOKYO x NYC<br/>EST. UNDERGROUND</div>
             </div>
             <div>
               <strong className="text-deep-red block mb-2 text-lg tracking-wider bg-black text-cream w-max px-2">FOCUS</strong>
               <div className="opacity-80">VISUAL STORYTELLING<br/>CINEMATIC PROD.</div>
             </div>
          </div>
        </div>
        
      </div>
      
      {/* Registration Marks */}
      <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-black opacity-50"></div>
      <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-black opacity-50"></div>
      <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-bottom border-black opacity-50"></div>
      <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-bottom border-black opacity-50"></div>
    </section>
  );
}
