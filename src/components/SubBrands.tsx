import React from 'react';

const brands = [
  {
    name: 'Bementory',
    tag: 'Acompañamiento',
    desc: 'Mentoría especializada para emprendedores que buscan impacto.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Begitality',
    tag: 'Transformación',
    desc: 'Digitalización humana y efectiva para organizaciones modernas.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Beventy',
    tag: 'Experiencias',
    desc: 'Eventos con alma que conectan personas e ideas brillantes.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  }
];

export const SubBrands = () => {
  return (
    <section id="marcas" className="py-24 bg-[#FBFBFE] overflow-hidden">
      <div className="mb-24">
        <div className="flex whitespace-nowrap overflow-hidden py-10 bg-[#070735] text-[#6EC1E4]">
          <div className="flex animate-[marquee_20s_linear_infinite] pause-hover">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-4xl md:text-6xl font-black uppercase tracking-tighter mx-10">
                Bementory <span className="text-[#61CE70]">×</span> Begitality <span className="text-[#EDB654]">×</span> Beventy <span className="text-white">×</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {brands.map((brand) => (
            <div 
              key={brand.name}
              className="group cursor-none"
            >
              <div className="relative h-[500px] overflow-hidden rounded-2xl mb-8">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070735] to-transparent opacity-60"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <span className="text-[#6EC1E4] text-xs font-bold tracking-widest uppercase mb-2 block">{brand.tag}</span>
                  <h3 className="text-3xl font-black">{brand.name}</h3>
                </div>
              </div>
              <p className="text-[#4B4B69] max-w-sm leading-relaxed">
                {brand.desc}
              </p>
              <button className="mt-6 flex items-center gap-2 text-[#070735] font-bold text-sm tracking-widest group">
                <span className="relative overflow-hidden block">
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-full">SABER MÁS</span>
                  <span className="absolute top-0 left-[-100%] inline-block transition-transform duration-300 group-hover:left-0">SABER MÁS</span>
                </span>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14m0 0l-7-7m7 7l-7 7" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .pause-hover:hover .flex {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
};
