'use client';

import { useState } from 'react';
import Loader from '../components/loader';
import Hero from '../components/hero';
import About from '../components/about';
import Services from '../components/services';
import Portfolio from '../components/portfolio';
import Process from '../components/process';
import Testimonials from '../components/testimonials';
import Contact from '../components/contact';
import Footer from '../components/footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative bg-black min-h-screen">
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <div className={`${loading ? 'h-screen overflow-hidden' : ''}`}>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <Contact />
        <Footer />

        {/* Bottom Scrolling Ticker Simulation */}
        <div className="h-12 border-t border-cream/20 flex items-center overflow-hidden bg-black z-50 relative font-display">
          <div className="flex whitespace-nowrap animate-none space-x-12 px-6 items-center">
            <span className="text-sm font-black uppercase text-pink-accent">SOCIAL CONTENT PRODUCTION</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-orange">COMMERCIAL SHOOTING</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-deep-red">CINEMATIC VIDEOGRAPHY</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-gold">PHOTO RETOUCHING</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-dark-green">VIDEO EDITING & MONTAGE</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-pink-accent">SOCIAL CONTENT PRODUCTION</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-orange">COMMERCIAL SHOOTING</span>
            <span className="text-sm font-black uppercase text-cream">●</span>
            <span className="text-sm font-black uppercase text-deep-red">CINEMATIC VIDEOGRAPHY</span>
          </div>
        </div>
      </div>
    </main>
  );
}
