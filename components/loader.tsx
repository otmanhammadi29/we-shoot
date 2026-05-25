'use client';

import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(loaderRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: onComplete,
          });
        }
      });
      
      tl.to({ val: 0 }, {
        val: 100,
        duration: 1.5,
        ease: "linear",
        onUpdate: function() {
          setProgress(Math.floor(this.targets()[0].val));
        }
      });
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[9990] bg-black text-cream flex items-center justify-center flex-col">
      <div className="absolute inset-0 scanlines opacity-30"></div>
      
      {/* Film strip animation hint */}
      <div className="absolute left-4 top-0 bottom-0 w-8 border-r-2 border-dashed border-cream/20 flex flex-col justify-between py-4 opacity-50">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-4 h-4 bg-cream/10 border border-cream/30 mx-auto"></div>
        ))}
      </div>
      
      <div className="text-center glitch-hover" data-text="LOADING...">
        <h1 className="font-display text-8xl md:text-9xl tracking-tighter text-outline-cream">LOADING...</h1>
        <p className="font-body text-xl mt-4 max-w-sm mx-auto text-orange">[{progress.toString().padStart(3, '0')}%] — CONNECTING TO MAINFRAME</p>
      </div>
    </div>
  );
}
