import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Bementory',
    subtitle: 'Consultoría y Mentoría',
    desc: 'Bementory es la rama de BeCubo que se encarga del acompañamiento estratégico. Ayudamos a nuevos emprendedores y a empresas consolidadas a rediseñar sus modelos de negocio bajo criterios de impacto positivo.',
    features: ['Validación de ideas', 'Planes de viabilidad', 'Estrategia de impacto', 'Crecimiento sostenible'],
    color: '#6EC1E4'
  },
  {
    title: 'Begitality',
    subtitle: 'Nativos Digitales Humanos',
    desc: 'Transformamos procesos analógicos en experiencias digitales fluidas. Entendemos la tecnología como una herramienta de empoderamiento humano, no como un fin en sí mismo.',
    features: ['Desarrollo Web & App', 'UX/UI Design', 'Digitalización de procesos', 'Soporte técnico ético'],
    color: '#61CE70'
  },
  {
    title: 'Beventy',
    subtitle: 'Cultura y Eventos',
    desc: 'Creamos espacios de conexión real. Diseñamos y producimos eventos culturales, formativos y corporativos que dejan huella y fomentan la red de colaboración.',
    features: ['Producción integral', 'Gestión cultural', 'Eventos sostenibles', 'Networking activo'],
    color: '#EDB654'
  }
];

export const ServicesDetail = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-block', {
        opacity: 0,
        x: (i) => i % 2 === 0 ? -100 : 100,
        duration: 1.2,
        stagger: 0.3,
        scrollTrigger: {
          trigger: '#servicios',
          start: 'top 60%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicios" ref={sectionRef} className="py-24 md:py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-32">
          <span className="text-[#6EC1E4] text-xs font-bold tracking-[0.5em] uppercase block mb-6">Nuestros Servicios</span>
          <h2 className="text-4xl md:text-7xl mb-8">Soluciones Integrales<br /><span className="text-[#070735]">Para el Mañana</span></h2>
          <div className="h-1 w-24 bg-[#61CE70] mx-auto"></div>
        </div>

        <div className="space-y-40">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`service-block flex flex-col md:flex-row items-center gap-12 md:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1">
                <div className="relative inline-block mb-6">
                  <h3 className="text-6xl md:text-8xl font-black opacity-10 absolute -top-12 -left-6 pointer-events-none" style={{ color: service.color }}>
                    0{index + 1}
                  </h3>
                  <h3 className="text-4xl md:text-6xl font-black text-[#070735]">{service.title}</h3>
                </div>
                <h4 className="text-xl font-bold tracking-widest text-[#4B4B69] mb-8 uppercase">{service.subtitle}</h4>
                <p className="text-lg text-[#54595F] leading-relaxed mb-10 max-w-xl">
                  {service.desc}
                </p>
                <ul className="grid grid-cols-2 gap-4">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm font-bold text-[#070735]">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: service.color }}></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-12">
                   <a 
                    href="https://wa.me/34659266672" 
                    className="inline-flex items-center gap-4 text-xs font-black tracking-widest uppercase group"
                   >
                    SABER MÁS 
                    <span className="w-10 h-10 rounded-full border border-[#070735] flex items-center justify-center group-hover:bg-[#070735] group-hover:text-white transition-all">
                      →
                    </span>
                   </a>
                </div>
              </div>
              
              <div className="flex-1 relative">
                <div 
                  className="absolute -inset-4 md:-inset-10 opacity-20 rounded-full blur-3xl"
                  style={{ backgroundColor: service.color }}
                ></div>
                <div className="relative aspect-square bg-[#FBFBFE] rounded-3xl overflow-hidden border border-black/5 shadow-2xl flex items-center justify-center p-12">
                   <img 
                    src={`https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&sig=${index}`} 
                    alt={service.title}
                    className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                   />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
