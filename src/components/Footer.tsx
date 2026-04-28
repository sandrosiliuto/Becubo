import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

export const Footer = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate grid dots
    const grid = gridRef.current;
    if (!grid) return;

    const rows = 15;
    const cols = 25;
    const total = rows * cols;
    
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'w-1 h-1 bg-white/20 rounded-full dot';
      grid.appendChild(dot);
    }

    const animateDots = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const rect = grid.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // React to mouse click or movement
      gsap.to('.dot', {
        scale: 1.5,
        y: -10,
        backgroundColor: '#6EC1E4',
        duration: 0.5,
        stagger: {
          grid: [rows, cols],
          from: 'center',
          amount: 1.5
        },
        ease: 'sine.out',
        overwrite: 'auto'
      });
    };

    // Constant subtle breathing animation
    const subtleAnim = gsap.to('.dot', {
      opacity: 0.4,
      duration: 2,
      stagger: {
        grid: [rows, cols],
        from: 'center',
        amount: 2
      },
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    return () => {
      if (grid) grid.innerHTML = '';
      subtleAnim.kill();
    };
  }, []);

  return (
    <footer className="relative bg-[#070735] pt-32 pb-12 text-white overflow-hidden">
      {/* Animated Mesh Background */}
      <div 
        ref={gridRef} 
        className="absolute inset-0 grid grid-cols-[repeat(25,1fr)] grid-rows-[repeat(15,1fr)] gap-4 p-8 pointer-events-none opacity-20"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-24 mb-24">
          <div>
            <Logo className="w-48 mb-12" color="#6EC1E4" />
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              ¿Listo para pensar<br />
              <span className="text-[#61CE70]">fuera del cubo?</span>
            </h2>
            <p className="text-xl text-white/50 max-w-md">
              Únete a la cooperación canaria de innovación y creatividad. Hagamos historia juntos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-[#6EC1E4] text-xs font-bold tracking-widest uppercase mb-8">Navegación</h4>
              <ul className="space-y-4">
                {['Inicio', 'Misión', 'Marcas', 'Cooperativa', 'Impacto'].map(text => (
                  <li key={text}>
                    <a href="#" className="text-white/60 hover:text-white transition-colors">{text}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#6EC1E4] text-xs font-bold tracking-widest uppercase mb-8">Contacto</h4>
              <ul className="space-y-4 text-white/60">
                <li>Calle Innovación 5, <br />Las Palmas de Gran Canaria</li>
                <li>hola@becubo.org</li>
                <li>+34 928 000 000</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-white/30 text-sm">
          <p>© 2026 BeCubo Ecosistema. Todos los derechos reservados.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white">Aviso Legal</a>
            <a href="#" className="hover:text-white">Privacidad</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
          <div className="flex items-center gap-4">
            {['Instagram', 'Linkedin', 'Twitter'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#6EC1E4] hover:text-[#070735] transition-all">
                {social[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
