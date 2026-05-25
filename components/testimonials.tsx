'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { quote: "THE RAW ENERGY THEY CAPTURED WAS EXACTLY WHAT OUR CAMPAIGN NEEDED. PURE KINETIC TRUTH.", client: "A. YAMAMOTO, TOKYO STUDIOS", rot: -2, x: -10, y: 10 },
  { quote: "THEY DON'T JUST SHOOT IT, THEY DECONSTRUCT IT. A MASTERCLASS IN UNDERGROUND AESTHETICS.", client: "C. WILLIAMS, NYC AGENCY", rot: 3, x: 20, y: -5 },
  { quote: "CINEMATIC, UNAPOLOGETIC, AND BRUTALLY HONEST. BEST MANIFESTO PROMO WE EVER COMMISSIONED.", client: "F. BLANCO, MADRID F.C.", rot: -1, x: 5, y: 15 },
];

export default function Testimonials() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.clipping', {
        y: 100,
        opacity: 0,
        rotate: () => (Math.random() - 0.5) * 20, // random rotation start
        stagger: 0.15,
        duration: 1.2,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-32 bg-[#1c1c1a] overflow-hidden border-b-[8px] border-cream">
      
      {/* Texture board */}
      <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-[url('https://picsum.photos/seed/textureboard/1000/1000')] bg-cover grayscale pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 flex flex-col items-center">
        
        {/* Board Label */}
        <div className="bg-black text-cream px-4 py-2 border-2 border-cream font-subheading tracking-widest text-sm md:text-lg mb-12 md:mb-16 transform -rotate-1 shadow-2xl">
          EVIDENCE / FIELD REPORTS
        </div>

        {/* Scattered Clippings */}
        <div className="relative w-full min-h-[400px] md:min-h-[600px] flex flex-col md:flex-row flex-wrap justify-center items-center gap-12 md:gap-16">
          {testimonials.map((t, i) => (
            <div 
              key={i} 
              className="clipping relative bg-off-white p-6 md:p-8 max-w-sm w-full border border-black shadow-[4px_4px_12px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[12px_12px_20px_rgba(0,0,0,0.6)] cursor-crosshair"
              style={{ transform: `rotate(${t.rot}deg) translate(${t.x}px, ${t.y}px)` }}
            >
              {/* Tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 tape-strip rotate-2 z-10 shadow-sm border border-black/5"></div>
              
              <div className="font-body text-black text-lg md:text-xl leading-relaxed italic mb-6">
                &quot;{t.quote}&quot;
              </div>
              
              <div className="flex justify-between items-end border-t border-black/20 pt-4">
                <div className="font-subheading text-deep-red tracking-wider font-bold">
                  {t.client}
                </div>
                <div className="w-8 h-8 rounded-full border border-deep-red flex items-center justify-center opacity-70">
                  <div className="w-4 h-4 border-t border-r border-deep-red transform rotate-45 translate-y-1"></div>
                </div>
              </div>
              
              {/* Background watermark */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-8xl text-black/5 pointer-events-none">
                0{i+1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
