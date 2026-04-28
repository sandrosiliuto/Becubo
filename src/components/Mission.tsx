import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    id: '01',
    title: 'Innovación',
    desc: 'Cuestionamos lo establecido para crear soluciones disruptivas.',
    color: '#6EC1E4'
  },
  {
    id: '02',
    title: 'Cercanía',
    desc: 'Acompañamiento real en cada etapa de tu proyecto.',
    color: '#61CE70'
  },
  {
    id: '03',
    title: 'Ética',
    desc: 'Buscamos un impacto positivo en la sociedad y el entorno.',
    color: '#EDB654'
  },
  {
    id: '04',
    title: 'Cooperación',
    desc: 'Juntos llegamos más lejos en la red de BeCubo.',
    color: '#46AC9C'
  }
];

export const Mission = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.pillar-card');

    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { 
          opacity: 0, 
          y: 60,
          clipPath: 'inset(0 100% 0 0)'
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0% 0 0)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section 
      id="misión"
      ref={sectionRef}
      className="py-24 md:py-40 bg-[#070735] text-white overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-32 items-end">
          <div>
            <span className="text-[#6EC1E4] text-xs font-bold tracking-[0.5em] uppercase block mb-6">Nuestra Misión</span>
            <h2 className="text-4xl md:text-7xl">Nuestros<br /><span className="text-[#61CE70]">Pilares Vitales</span></h2>
          </div>
          <p className="text-lg text-white/60 max-w-md pb-4">
            BeCubo nace con el propósito de crear un ecosistema donde la creatividad y la innovación estén al servicio de las personas y del planeta.
          </p>
        </div>

        <div ref={containerRef} className="grid md:grid-cols-4 gap-4">
          {pillars.map((pillar) => (
            <div 
              key={pillar.id}
              className="pillar-card group relative p-8 h-[400px] bg-white/5 border border-white/10 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:bg-white/10"
            >
              <span className="text-5xl font-black text-white/10 group-hover:text-[#6EC1E4]/20 transition-colors">
                {pillar.id}
              </span>
              
              <div>
                <h3 className="text-2xl mb-4" style={{ color: pillar.color }}>{pillar.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div 
                className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-700 group-hover:w-full"
                style={{ backgroundColor: pillar.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
