import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { SubBrands } from './components/SubBrands';
import { ServicesDetail } from './components/ServicesDetail';
import { Cooperative } from './components/Cooperative';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div id="inicio">
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
        
        <main>
          <Hero />
          
          <section id="impacto" className="py-20 bg-white flex justify-center border-b border-black/5">
             <div className="container px-6 grid md:grid-cols-3 gap-12 text-center">
                <div className="p-8">
                  <h4 className="text-6xl font-black text-[#6EC1E4] mb-2 tracking-tighter">+200</h4>
                  <p className="text-[#4B4B69] font-bold uppercase tracking-widest text-xs">Empresas acompañadas</p>
                </div>
                <div className="p-8">
                  <h4 className="text-6xl font-black text-[#61CE70] mb-2 tracking-tighter">50k</h4>
                  <p className="text-[#4B4B69] font-bold uppercase tracking-widest text-xs">Impacto social directo</p>
                </div>
                <div className="p-8">
                  <h4 className="text-6xl font-black text-[#EDB654] mb-2 tracking-tighter">100%</h4>
                  <p className="text-[#4B4B69] font-bold uppercase tracking-widest text-xs">Compromiso Ético</p>
                </div>
             </div>
          </section>

          <Mission />
          
          <section className="bg-[#FBFBFE]">
            <SubBrands />
          </section>

          <ServicesDetail />
          
          <Cooperative />

          <section className="py-40 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
              <div className="max-w-5xl mx-auto text-center">
                <span className="serif-accent italic text-3xl md:text-5xl text-[#54595F] leading-snug">
                  "En <span className="text-[#6EC1E4] not-italic font-black sans-serif">BeCubo</span>, no solo diseñamos el futuro; lo democratizamos a través de la cooperación radical y el emprendimiento con alma."
                </span>
                <div className="mt-12 h-[2px] w-24 bg-[#61CE70] mx-auto" />
                <p className="mt-8 font-black text-[#070735] tracking-widest uppercase text-sm">Visión Cooperativa 2026</p>
              </div>
            </div>
          </section>

          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
