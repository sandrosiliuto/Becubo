import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: onComplete
    });

    tl.set('.cube-outline, .cube-inner', { strokeDasharray: 800, strokeDashoffset: 800 })
      .to('.cube-outline, .cube-inner', {
        strokeDashoffset: 0,
        duration: 2.5,
        stagger: 0.3,
        ease: 'expo.inOut'
      })
      .fromTo(logoRef.current, 
        { opacity: 0, scale: 0.5, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: 'expo.out' },
        '-=1.8'
      )
      .to('.preloader-bar', {
        scaleX: 1,
        duration: 2,
        ease: 'power4.inOut'
      }, '-=2')
      .to(containerRef.current, {
        y: '-100%',
        duration: 1.2,
        ease: 'expo.inOut',
        delay: 0.2
      });

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#070735] w-full h-full"
    >
      <div ref={logoRef} className="flex flex-col items-center gap-12 opacity-0 w-full max-w-lg px-6">
        <Logo className="w-full" color="#6EC1E4" />
        <div className="h-[1px] w-full bg-white/5 overflow-hidden relative">
          <div className="absolute inset-0 bg-[#61CE70] preloader-bar origin-left scale-x-0"></div>
        </div>
        <div className="text-white/20 text-[10px] tracking-[1em] uppercase font-black">Thinking out of the Cube</div>
      </div>
    </div>
  );
};
