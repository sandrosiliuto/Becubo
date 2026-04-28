import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

export const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Text animation
    const titleLines = titleRef.current?.querySelectorAll('.line-inner');
    if (titleLines) {
      gsap.fromTo(titleLines, 
        { y: '100%', skewY: 10 },
        { y: 0, skewY: 0, duration: 1.5, stagger: 0.2, ease: 'power4.out', delay: 0.5 }
      );
    }

    // Node Garden / Orbit Particles (Animejs)
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    let width = canvasRef.current!.width = window.innerWidth;
    let height = canvasRef.current!.height = window.innerHeight;

    const particles: any[] = [];
    const particleCount = 60; // Increased count

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 3 + 1
      });
    }

    const animateNodes = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#C2E5F5'; // Lighter primary for subtler effect
      ctx.strokeStyle = 'rgba(110, 193, 228, 0.15)'; // More visible lines

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 200) { // Increased connection distance
            ctx.beginPath();
            ctx.lineWidth = 1 - dist / 200;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animateNodes);
    };

    animateNodes();

    const handleResize = () => {
      width = canvasRef.current!.width = window.innerWidth;
      height = canvasRef.current!.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden bg-white mt-0"
    >
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 opacity-60 w-full h-full object-cover"
      />
      
      <div className="w-full px-6 relative z-10 text-center">
        <div className="mb-16 inline-block">
          <div className="relative group p-12">
            <Logo className="w-64 md:w-96 transform transition-transform group-hover:scale-105 duration-1000 ease-out" color="#070735" />
            <div className="absolute inset-0 border-[0.5px] border-[#6EC1E4]/30 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute -inset-10 border-[0.5px] border-[#6EC1E4]/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
          </div>
        </div>

        <h1 ref={titleRef} className="text-6xl md:text-[10rem] flex flex-col items-center leading-[0.8] mb-12">
          <span className="overflow-hidden block py-4">
            <span className="line-inner block">Thinking out</span>
          </span>
          <span className="overflow-hidden block py-4">
            <span className="line-inner block text-[#6EC1E4] italic">of the Cube</span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-12 opacity-0 animate-[fadeIn_1.5s_ease-out_1.5s_forwards]">
          <div className="text-left max-w-sm">
             <p className="text-xl text-[#4B4B69] font-medium leading-relaxed">
              Transformamos realidades en un ecosistema de <span className="text-[#070735] font-black">innovación ética</span> y creatividad sin límites.
            </p>
          </div>
          <div className="w-[1px] h-20 bg-black/10 hidden md:block"></div>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <a 
              href="https://wa.me/34659266672"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#070735] text-white px-12 py-6 rounded-full font-black tracking-widest hover:bg-[#6EC1E4] transition-all transform hover:-translate-y-1 shadow-2xl"
            >
              ¿EMPEZAMOS?
            </a>
            <button className="flex items-center gap-4 text-[#070735] font-black group">
              <span className="text-sm tracking-widest">NUESTRO IMPACTO</span>
              <span className="w-14 h-14 rounded-full border border-[#070735] flex items-center justify-center group-hover:bg-[#070735] group-hover:text-white transition-all transform group-hover:rotate-45">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span className="text-[10px] tracking-[0.5em] text-[#4B4B69] uppercase">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#6EC1E4] to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[#070735] animate-[scrollLine_2s_ease-in-out_infinite]" />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}} />
    </section>
  );
};
