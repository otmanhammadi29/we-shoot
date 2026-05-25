'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
        stagger: 0.2,
        duration: 1.2,
        ease: 'power4.out',
        delay: 1.5, // Appears after loader
      });
      
      gsap.to('.hero-badge', {
        rotate: 360,
        repeat: -1,
        duration: 15,
        ease: 'linear'
      });
      
      gsap.fromTo('.light-leak', { x: '-100%' }, {
        x: '200%',
        duration: 3,
        ease: 'power2.inOut',
        delay: 2
      });
      
      // Parallax bg
      gsap.to('.hero-bg', {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full min-h-[100svh] md:h-[100svh] bg-black overflow-hidden flex flex-col font-display text-cream select-none overflow-y-auto">
      {/* Background layer */}
      <div className="hero-bg absolute inset-0 z-0 h-[120vh] -top-[10vh] mix-blend-luminosity opacity-40 pointer-events-none">
        <Image 
          src="https://picsum.photos/seed/sports/1920/1080"
          alt="Vintage background layer" 
          fill 
          className="object-cover grayscale contrast-200"
          referrerPolicy="no-referrer"
          priority
        />
        <div className="absolute inset-0 scanlines opacity-50"></div>
        <div className="absolute inset-0 bg-halftone opacity-30 mix-blend-overlay"></div>
      </div>
      
      {/* Light leak */}
      <div className="light-leak absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-orange/30 to-transparent mix-blend-screen -skew-x-12 z-20 pointer-events-none"></div>

      {/* Main Layout */ }
      <div className="flex-1 flex flex-col md:flex-row relative z-30 w-full h-full pb-20 md:pb-0 pt-16 md:pt-20">

        {/* Left Column: Magazine Cover Style */}
        <div className="w-full md:w-2/3 md:border-r border-cream/20 relative flex flex-col p-4 md:p-12 h-auto md:h-full mt-10 md:mt-0">
          {/* Header Deck */}
          <div className="flex justify-between items-start mb-8 md:mb-16 gap-2 relative mt-4 md:mt-0">
            <div className="flex flex-col relative z-20">
              <div className="w-20 h-8 tape-strip absolute -top-2 -left-4 -rotate-3 z-0"></div>
              <span className="bg-dark-green text-cream px-2 py-0.5 text-xs font-bold font-body relative z-10 w-max">PROD_UNIT_77</span>
              <h2 className="font-display text-3xl md:text-[42px] leading-none tracking-tighter uppercase mt-1 relative z-10">UNDERGROUND<br/>STUDIO_V1</h2>
            </div>
            <div className="flex flex-col text-right items-end font-body relative z-20">
              <span className="text-[8px] md:text-sm tracking-widest text-cream max-w-[120px] md:max-w-none leading-tight md:leading-normal">ISSUE NO. 001 / WINTER EDITION</span>
              <span className="text-[8px] md:text-xs mt-1 border border-orange text-orange px-1 bg-black/50 w-max">AUTHORIZATION: GRANTED</span>
            </div>
          </div>

          {/* Hero Type */}
          <div className="flex-1 relative flex flex-col justify-center py-12 md:py-0">
            {/* Background Large Number */}
            <div className="absolute -left-4 md:-left-12 top-0 md:-top-10 text-[40vw] md:text-[320px] font-display text-dark-green opacity-20 -z-10 leading-none">01</div>
            
            <h1 className="hero-text text-[22vw] md:text-[140px] leading-[0.85] font-display tracking-tighter uppercase text-outline-cream break-words">
              WE_SHOOT
            </h1>
            <h1 className="hero-text text-[24vw] md:text-[180px] leading-[0.8] font-display tracking-tighter uppercase -mt-2 md:-mt-4 text-cream break-words">
              STORIES
            </h1>
            <div className="mt-4 md:mt-8 flex gap-4 items-center flex-wrap">
              <span className="hero-text bg-orange text-black px-2 md:px-4 py-1 text-[10px] md:text-sm font-subheading font-bold tracking-[0.1em] md:tracking-[0.2em] italic w-max">RAW. CINEMATIC. UNFILTERED.</span>
              <div className="hidden md:block flex-1 h-[1px] bg-cream/30"></div>
            </div>
          </div>

        </div>

        {/* Right Column: Info & Content */}
        <div className="w-full md:w-1/3 flex flex-col p-4 md:p-8 bg-off-white/5 relative h-auto md:h-full mt-4 md:mt-0 border-t md:border-t-0 border-cream/20">

          {/* Manga style portraits */}
          <div className="absolute top-4 right-4 md:top-8 md:right-8 flex md:flex-col space-x-1 md:space-x-0 md:space-y-1 border-2 border-black bg-cream p-1 transform rotate-2 md:-rotate-2 z-20 shadow-lg">
            {[1,2,3].map((i) => (
              <div key={i} className="w-16 h-12 relative grayscale contrast-150 mix-blend-multiply border border-black overflow-hidden">
                <Image src={`https://picsum.photos/seed/face${i+10}/150/100`} alt="Manga char" fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Tape Detail */}
          <div className="absolute top-0 right-12 w-24 h-8 tape-strip transform rotate-2 z-40"></div>

          {/* Sticker Badge */}
          <div className="absolute -right-4 md:-left-16 top-32 md:top-24 w-20 h-20 md:w-32 md:h-32 rounded-full bg-gold text-black flex items-center justify-center text-center p-1 md:p-4 border-2 border-black transform -rotate-12 md:rotate-12 z-40 shadow-xl opacity-90 hero-badge">
            <span className="text-[6px] md:text-[10px] font-display leading-none uppercase tracking-widest">APPROVED BY THE CODE AUTHORITY ©2004</span>
          </div>

          {/* Navigation List */}
          <div className="mt-20 md:mt-24 mb-8 flex-1 space-y-4 relative z-30 font-display md:pl-4">
            <div className="group cursor-pointer">
              <span className="text-[10px] text-pink-accent font-body font-bold">CH-01</span>
              <h3 className="text-4xl font-bold tracking-tighter uppercase group-hover:text-orange transition-colors">ARCHIVES</h3>
              <div className="h-[1px] w-full bg-cream/20 mt-1"></div>
            </div>
            <div className="group cursor-pointer">
              <span className="text-[10px] text-pink-accent font-body font-bold">CH-02</span>
              <h3 className="text-4xl font-bold tracking-tighter uppercase group-hover:text-orange transition-colors">SERVICES</h3>
              <div className="h-[1px] w-full bg-cream/20 mt-1"></div>
            </div>
            <div className="group cursor-pointer">
              <span className="text-[10px] text-pink-accent font-body font-bold">CH-03</span>
              <h3 className="text-4xl font-bold tracking-tighter uppercase group-hover:text-orange transition-colors">CLIENTS</h3>
              <div className="h-[1px] w-full bg-cream/20 mt-1"></div>
            </div>
            <div className="group cursor-pointer">
              <span className="text-[10px] text-pink-accent font-body font-bold">CH-04</span>
              <h3 className="text-4xl font-bold tracking-tighter uppercase group-hover:text-orange transition-colors">DIRECT_LINE</h3>
              <div className="h-[1px] w-full bg-cream/20 mt-1"></div>
            </div>
          </div>

          <div className="mt-auto md:mb-12 p-4 md:p-6 border-2 border-deep-red bg-black relative transform rotate-1">
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-deep-red flex items-center justify-center text-[10px] text-cream font-subheading font-bold italic">
              NOTE
            </div>
            <p className="text-[10px] sm:text-xs leading-relaxed italic opacity-80 font-body">
              &quot;WE DON&apos;T MAKE ADS. WE MAKE CULTURE. EVERY FRAME IS A STATEMENT. EVERY CUT IS A MANIFESTO.&quot;
            </p>
            <p className="mt-4 text-[10px] uppercase font-bold font-body text-deep-red tracking-widest">- TOKYO / PARIS / NYC</p>
          </div>

          {/* Scan lines on bottom div */}
          <div className="absolute bottom-0 right-0 w-full h-1/4 pointer-events-none opacity-[0.02]" style={{ background: "linear-gradient(to bottom, transparent, #FFF)" }}></div>
        </div>

      </div>

    </section>
  );
}
