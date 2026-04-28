import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

export const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  return (
    <header 
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-[5000] px-6 py-4 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="w-40" color={isScrolled ? '#070735' : '#070735'} />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { name: 'Inicio', id: 'inicio' },
            { name: 'Misión', id: 'mision' },
            { name: 'Servicios', id: 'servicios' },
            { name: 'Impacto', id: 'impacto' },
            { name: 'Contacto', id: 'contacto' }
          ].map((item) => (
            <a 
              key={item.name}
              href={`#${item.id}`}
              className="text-[#4B4B69] font-medium text-sm uppercase tracking-widest relative group"
            >
              {item.name}
              <span className="absolute left-1/2 bottom-[-4px] w-0 h-[2px] bg-[#6EC1E4] transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
            </a>
          ))}
        </nav>

        <a 
          href="https://wa.me/34659266672?text=Hola%20BeCubo,%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n." 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#61CE70] text-[#070735] px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-transform hover:scale-105 active:scale-95"
        >
          ¿EMPEZAMOS?
        </a>
      </div>
    </header>
  );
};
