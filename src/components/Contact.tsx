import React from 'react';

export const Contact = () => {
  return (
    <section id="contacto" className="py-24 md:py-40 bg-[#FBFBFE]">
      <div className="container mx-auto px-6">
        <div className="bg-[#070735] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[600px]">
          <div className="flex-1 p-12 md:p-24 text-white flex flex-col justify-center">
            <span className="text-[#6EC1E4] text-xs font-bold tracking-[0.5em] uppercase block mb-6">Hablemos</span>
            <h2 className="text-4xl md:text-7xl mb-12 font-black leading-tight">Impulsa tu<br /><span className="text-[#61CE70]">Talento</span> ahora.</h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-12">
                <div>
                  <h4 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">Ubicación</h4>
                  <p className="text-xl">Santa Cruz de Tenerife, <br />Tenerife, Islas Canarias</p>
                </div>
                <div>
                  <h4 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">Email</h4>
                  <p className="text-xl">hola@becubo.org</p>
                </div>
              </div>
              <div className="space-y-12">
                <div>
                  <h4 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">WhatsApp</h4>
                  <p className="text-xl">+34 659 26 66 72</p>
                </div>
                <div className="pt-4">
                   <a 
                    href="https://wa.me/34659266672" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#61CE70] text-[#070735] px-10 py-5 rounded-full font-black tracking-widest hover:scale-105 transition-transform uppercase text-sm shadow-xl shadow-[#61CE70]/20"
                   >
                     CONTACTAR POR WHATSAPP
                   </a>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-1 relative overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" 
              alt="BeCubo Team"
              className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070735] via-transparent to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center p-12">
               <div className="border border-white/10 p-12 rounded-full aspect-square flex items-center justify-center animate-[pulse_4s_infinite]">
                  <div className="border border-white/20 p-8 rounded-full">
                    <div className="w-16 h-16 bg-[#6EC1E4] rounded-full flex items-center justify-center text-[#070735] font-black text-2xl">
                      !
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
