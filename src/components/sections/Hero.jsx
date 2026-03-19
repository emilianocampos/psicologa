import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(textRef.current.children, 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
    )
    .fromTo(imageRef.current,
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.6"
    );
  }, []);

  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-primary-50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          
          <div ref={textRef} className="flex-1 text-center md:text-left">
            <div className="inline-block bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6">
              Psicólogo Clínico UBA
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6 tracking-tight">
              Un espacio seguro para tu <span className="text-primary-600">bienestar emocional</span>.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Hola, soy el Dr. Martín Alvarez. Te acompaño a encontrar herramientas para superar la ansiedad, el estrés y mejorar tu calidad de vida con un enfoque cercano y profesional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#contact" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg text-lg">
                Agendá tu sesión
              </a>
              <a href="#services" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-3.5 rounded-full font-medium transition-all shadow-sm hover:shadow text-lg">
                Conocé más
              </a>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md md:max-w-none relative">
            {/* Background Blob/Decoration */}
            <div className="absolute inset-0 bg-sage-200 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
            
            <img 
              ref={imageRef}
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop" 
              alt="Dr. Martín Alvarez" 
              className="w-full h-auto object-cover rounded-[2.5rem] shadow-xl aspect-[4/5] object-center"
            />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style={{animationDuration: '3s'}}>
              <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center text-sage-600 font-bold text-xl">
                +10
              </div>
              <div className="text-sm font-medium text-slate-700 leading-tight">
                Años de<br/>experiencia
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
