import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Heart, Zap, Shield, Coffee, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const areas = [
  { icon: <Zap size={28} />, title: "Ansiedad", desc: "Manejá los pensamientos intrusivos y recuperá la calma." },
  { icon: <Coffee size={28} />, title: "Estrés", desc: "Herramientas prácticas para afrontar el día a día." },
  { icon: <Brain size={28} />, title: "Depresión", desc: "Acompañamiento para reencontrar la motivación." },
  { icon: <Heart size={28} />, title: "Problemas de Pareja", desc: "Mejorá la comunicación y la dinámica relacional." },
  { icon: <Shield size={28} />, title: "Autoestima", desc: "Fortalecé tu seguridad y amor propio." },
  { icon: <Compass size={28} />, title: "Crisis Vitales", desc: "Orientación en momentos de incertidumbre y cambio." }
];

const HelpAreas = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelector('.section-header'),
      { y: 30, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(cardsRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out",
        scrollTrigger: {
          trigger: el.querySelector('.grid'),
          start: "top 85%",
        }
      }
    );

    // Hover effect setup
    cardsRef.current.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -8, scale: 1.02, duration: 0.3, ease: "power1.out", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: "power1.out", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)" });
      });
    });
  }, []);

  return (
    <section id="areas" ref={sectionRef} className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Abstract bg element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="section-header text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">¿En qué puedo ayudarte?</h2>
          <p className="text-lg text-slate-600">
            A través de la Terapia Cognitivo-Conductual, abordamos de manera práctica y enfocada aquellas situaciones que limitan tu bienestar cotidiano.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow flex flex-col items-center text-center cursor-default bg-opacity-90 backdrop-blur-sm"
            >
              <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{area.title}</h3>
              <p className="text-slate-600">
                {area.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HelpAreas;
