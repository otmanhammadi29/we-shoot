'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: 'URBAN ECHO', category: 'COMMERCIAL', year: '2023', img: 'https://picsum.photos/seed/port1/1080/1600' },
  { id: 2, title: 'NEO TOKYO', category: 'FASHION FILM', year: '2022', img: 'https://picsum.photos/seed/port2/1600/1080' },
  { id: 3, title: 'MIDNIGHT RUN', category: 'AUTO COMMERCIAL', year: '2024', img: 'https://picsum.photos/seed/port3/1200/1200' },
  { id: 4, title: 'STREET TALES', category: 'DOCUMENTARY', year: '2021', img: 'https://picsum.photos/seed/port4/1080/1600' },
];

export default function Portfolio() {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const getScrollAmount = () => {
        let trackWidth = track.current?.scrollWidth || 0;
        return -(trackWidth - window.innerWidth);
      };

      const tween = gsap.to(track.current, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollAmount() * -1}`,
          invalidateOnRefresh: true
        }
      });

      // Individual image parallax
      gsap.utils.toArray('.port-img-inner').forEach((el: any) => {
        gsap.to(el, {
          xPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            containerAnimation: tween,
            start: 'left right',
            end: 'right left',
            scrub: true
          }
        });
      });

    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-screen bg-black overflow-hidden flex flex-col justify-center border-b-[8px] border-cream">
      
      {/* Background Section Title */}
      <div className="absolute top-24 left-4 md:top-12 md:left-12 z-20 mix-blend-difference pb-2 md:pb-4 border-b border-cream/20">
        <h2 className="font-display text-2xl md:text-4xl text-cream tracking-widest uppercase">
          SELECTED ARCHIVES
        </h2>
        <div className="font-body text-[10px] md:text-xs text-orange tracking-[0.2em] mt-1">
          CONFIDENTIAL DOSSIERS
        </div>
      </div>

      <div ref={track} className="flex h-[50vh] md:h-[70vh] pl-[10vw] pr-[50vw] mt-20 md:mt-0">
        {projects.map((proj, i) => (
          <div key={proj.id} className="relative flex-shrink-0 w-[85vw] md:w-[50vw] h-[80%] md:h-full mr-12 md:mr-[10vw] flex items-center group">
            
            {/* Ink-line Divider */}
            {i !== 0 && (
              <div className="absolute -left-8 md:-left-[5vw] top-1/2 -translate-y-1/2 h-[120%] w-[1px] bg-cream/20">
                <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-4 h-4 border border-cream/40 flex items-center justify-center">
                  <div className="w-1 h-1 bg-cream/50"></div>
                </div>
              </div>
            )}

            <div className="relative w-full h-[80%] overflow-hidden border border-cream/20 group-hover:border-cream/80 transition-colors duration-500">
              
              {/* Image with parallax inside */}
              <div className="relative w-[120%] h-full -left-[10%] port-img-inner filter grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image 
                  src={proj.img}
                  alt={proj.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Scanlines over image */}
              <div className="absolute inset-0 scanlines opacity-50 z-10 pointer-events-none"></div>

              {/* Tint layer */}
              <div className="absolute inset-0 bg-dark-green mix-blend-multiply opacity-30 group-hover:opacity-0 transition-opacity duration-700 z-[11] pointer-events-none"></div>
            </div>

            {/* Typography overlay */}
            <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-20 pointer-events-none w-[110%] md:w-[120%] mix-blend-screen">
              <div className="font-body text-[10px] md:text-sm text-orange bg-black px-2 py-1 w-max mb-2 border border-orange font-bold">
                {proj.category}
              </div>
              <h3 className="font-display text-5xl sm:text-6xl md:text-[8rem] text-cream leading-[0.8] tracking-tighter drop-shadow-2xl uppercase relative break-words whitespace-normal">
                <span className="absolute inset-0 text-outline-cream opacity-50 translate-x-1 translate-y-1">{proj.title}</span>
                <span className="relative z-10">{proj.title}</span>
              </h3>
            </div>

            {/* Year Stamp */}
            <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-dashed border-red-500 flex items-center justify-center rotate-45 group-hover:-rotate-12 transition-transform duration-700 z-20 mix-blend-difference md:mix-blend-screen opacity-90 md:opacity-70 bg-black md:bg-transparent">
               <div className="font-body text-red-500 text-lg font-bold">
                 {proj.year}
               </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
