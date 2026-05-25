'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const container = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.contact-form > *', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%"
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-20 md:py-48 bg-dark-green text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 border-[4px] md:border-[12px] border-cream relative z-10 p-6 md:p-16 bg-black">
        
        {/* Left: Giant Type */}
        <div className="flex flex-col justify-center">
          <div className="w-max bg-orange text-black px-2 py-1 font-body font-bold text-[10px] md:text-xs mb-6 md:mb-8">
            TRANSMISSION SECURE
          </div>
          
          <h2 className="font-display text-5xl sm:text-6xl md:text-[9rem] leading-[0.8] tracking-tighter text-outline-cream">
            LET&apos;S SHOOT
          </h2>
          <h2 className="font-display text-5xl sm:text-6xl md:text-[9rem] leading-[0.8] tracking-tighter text-cream mb-4 md:mb-6">
            SOMETHING GREAT
          </h2>
          
          <p className="font-subheading text-base md:text-3xl text-orange tracking-widest mt-2 md:mt-4">
            BOOK A SESSION / DROP A MESSAGE
          </p>

          <div className="mt-8 md:mt-16 font-body space-y-4 text-[10px] md:text-sm">
            <div className="flex border-b border-cream/20 pb-2">
              <span className="w-24 text-cream/50">DIRECT LINE:</span>
              <span className="text-pink-accent font-bold">STUDIO@WESHOOT.CF</span>
            </div>
            <div className="flex border-b border-cream/20 pb-2">
              <span className="w-24 text-cream/50">LOCATION:</span>
              <span>10024 TOKYO x NYC</span>
            </div>
            <div className="flex border-b border-cream/20 pb-2">
              <span className="w-24 text-cream/50">SOCIAL:</span>
              <ul className="flex space-x-4">
                <li>[1] INSTAGRAM</li>
                <li>[2] TWITTER</li>
                <li>[3] VIMEO</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Vintage Form */}
        <div className="contact-form flex flex-col justify-center bg-off-white text-black p-6 md:p-12 border border-black relative mt-8 md:mt-0">
          
          <div className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 md:w-12 md:h-12 rounded-full border border-deep-red text-deep-red flex items-center justify-center font-display text-sm md:text-xl -rotate-12">
            X
          </div>

          <h3 className="font-body font-bold text-sm md:text-lg mb-6 md:mb-8 border-b-2 border-black pb-2 w-max pr-8">
            TRANSMISSION LOG // FORM 08A
          </h3>

          <form className="space-y-8 flex flex-col" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <label className="font-body text-xs text-black/60 absolute -top-4 left-0">IDENTIFICATION (NAME)</label>
              <input 
                type="text" 
                placeholder="ENTER DESIGNATION..." 
                className="w-full bg-transparent border-b-2 border-black py-2 font-body text-lg focus:outline-none focus:border-orange transition-colors placeholder-black/20 rounded-none"
              />
            </div>
            
            <div className="relative mt-10">
              <label className="font-body text-xs text-black/60 absolute -top-4 left-0">FREQUENCY (EMAIL)</label>
              <input 
                type="email" 
                placeholder="ENTER FREQUENCY..." 
                className="w-full bg-transparent border-b-2 border-black py-2 font-body text-lg focus:outline-none focus:border-orange transition-colors placeholder-black/20 rounded-none"
              />
            </div>
            
            <div className="relative mt-10">
              <label className="font-body text-xs text-black/60 absolute -top-4 left-0">MESSAGE CONTENTS</label>
              <textarea 
                placeholder="TRANSMIT DIRECTIVE..." 
                rows={4}
                className="w-full bg-transparent border-b-2 border-black py-2 font-body text-lg focus:outline-none focus:border-orange transition-colors placeholder-black/20 resize-none rounded-none"
              />
            </div>

            <button 
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="mt-8 self-start font-display text-3xl md:text-5xl bg-black text-cream px-6 md:px-8 py-2 md:py-3 border-4 border-black hover:bg-orange hover:text-black hover:border-black transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[4px_4px_0px_#000] md:hover:shadow-[6px_6px_0px_#000] relative overflow-hidden"
            >
              {hovered && <div className="absolute inset-0 bg-halftone opacity-30 mix-blend-multiply pointer-events-none"></div>}
              SEND IT →
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
