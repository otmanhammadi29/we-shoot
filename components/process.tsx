'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'BRIEF & VISION', color: 'bg-deep-red', text: 'DECODING THE CORE MESSAGE' },
  { num: '02', title: 'PRE-PRODUCTION', color: 'bg-dark-green', text: 'SCOUTING & ASSEMBLING CREW' },
  { num: '03', title: 'THE SHOOT', color: 'bg-orange', text: 'CAPTURING RAW TRUTH' },
  { num: '04', title: 'POST & DELIVERY', color: 'bg-cream', text: 'ASSEMBLING THE TIMELINE' },
];

export default function Process() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.process-panel', {
        scaleX: 0,
        transformOrigin: "left center",
        stagger: 0.2,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%"
        }
      });
      
      gsap.from('.process-border', {
        strokeDashoffset: 1000,
        strokeDasharray: 1000,
        stagger: 0.2,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%"
        }
      });

      gsap.from('.process-content', {
        opacity: 0,
        x: -20,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.3,
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%"
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-24 bg-cream text-black border-b-[8px] border-black overflow-hidden">
      
      {/* Background grain explicitly boosted */}
      <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 border-b-4 border-black pb-4">
          <h2 className="font-display text-4xl md:text-7xl text-black mb-4 md:mb-0">
            STORYBOARD
          </h2>
          <div className="font-body text-[10px] md:text-xs text-left md:text-right font-bold w-max px-2 bg-black text-cream">
            OPERATIONAL PROTOCOL // VER. 1.0.4
          </div>
        </div>

        {/* Manga sequential panels layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-0 border-l-[4px] md:border-l-[8px] border-r-[4px] md:border-r-[8px] border-black p-2 md:p-4 bg-off-white shadow-2xl relative">
          
          {steps.map((step, i) => (
            <div key={i} className={`process-panel relative h-64 md:h-80 border-[3px] border-black flex flex-col justify-between overflow-hidden bg-cream ${i !== 3 ? 'md:mr-2 mb-4 md:mb-0' : ''}`}>
              
              {/* Massive background number */}
              <div className="absolute -bottom-4 -right-4 font-display text-[150px] text-black/5 leading-none pointer-events-none z-0">
                {step.num}
              </div>

              {/* Top Header */}
              <div className={`w-full py-2 px-3 ${step.color} ${step.num === '04' ? 'text-black' : 'text-cream'} border-b-[3px] border-black flex justify-between items-center z-10 relative`}>
                <span className="font-subheading tracking-wider font-bold text-sm">{step.title}</span>
                <span className="font-body text-xs border border-current px-1">[{step.num}]</span>
              </div>

              {/* Center Content */}
              <div className="process-content relative z-10 p-4 h-full flex flex-col justify-end">
                <div className="w-10 h-10 border-2 border-black flex items-center justify-center mb-4 text-deep-red">
                  {/* Abstract manga movement icon */}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="square" strokeLinejoin="miter"/>
                    <path d="M2 12h1" strokeLinecap="square"/>
                  </svg>
                </div>
                <p className="font-body text-sm font-bold bg-black text-cream px-2 py-1 w-max mb-1">
                  PHASE {step.num}
                </p>
                <p className="font-body text-xs tracking-wide">
                  {step.text}
                </p>
              </div>

              {/* Animated Border effect */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
                <rect width="100%" height="100%" fill="none" stroke="black" strokeWidth="6" className="process-border" />
              </svg>
            </div>
          ))}

        </div>
        
      </div>
    </section>
  );
}
