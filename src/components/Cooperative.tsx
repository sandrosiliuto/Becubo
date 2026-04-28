import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Cooperative = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section className="py-24 md:py-40 bg-[#070735] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
           <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
             <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.1"/>
           </pattern>
           <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <span className="text-[#6EC1E4] text-xs font-bold tracking-[0.5em] uppercase block mb-6">El modelo BeCubo</span>
          <h2 className="text-4xl md:text-7xl mb-12">Una <span className="text-[#61CE70]">Cooperativa</span> que <br />Rompe Moldes.</h2>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
            <div className="space-y-8">
              <p className="text-xl text-white/70 leading-relaxed">
                BeCubo no es solo una empresa de servicios. Somos una cooperativa de trabajo asociado donde la propiedad es colectiva y las decisiones son democráticas. 
              </p>
              <p className="text-lg text-white/50">
                Nuestro enfoque se basa en la economía del bien común, priorizando el impacto social y ambiental sobre el beneficio económico a corto plazo. 
              </p>
              <div className="pt-8">
                 <button className="flex items-center gap-4 group">
                    <span className="text-sm font-black tracking-widest uppercase">Leer nuestro manifiesto</span>
                    <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#6EC1E4] group-hover:text-[#070735] transition-all">
                      ↓
                    </span>
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'Democracia', icon: '⚖️' },
                 { label: 'Igualdad', icon: '🤝' },
                 { label: 'Territorio', icon: '📍' },
                 { label: 'Futuro', icon: '🚀' }
               ].map(item => (
                 <div key={item.label} className="p-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors">
                    <span className="text-4xl mb-4">{item.icon}</span>
                    <span className="font-bold tracking-widest text-xs uppercase">{item.label}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
