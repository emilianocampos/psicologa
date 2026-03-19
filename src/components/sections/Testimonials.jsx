import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    text: "Llegué con mucha ansiedad y sentía que no podía avanzar. Martín me brindó herramientas concretas desde el primer día. Hoy siento que recuperé el control de mi vida.",
    author: "M. T.",
    modality: "Terapia Individual"
  },
  {
    text: "Estábamos pasando por un momento muy difícil en nuestra relación. La terapia de pareja nos ayudó a comunicarnos sin lastimarnos y a entendernos mejor.",
    author: "L. & P.",
    modality: "Terapia de Pareja"
  },
  {
    text: "Por mi trabajo viajo constantemente, así que la modalidad online me salvó. Su enfoque es sumamente empático y profesional, a pesar de la pantalla.",
    author: "F. G.",
    modality: "Sesiones Online"
  }
];

const Testimonials = () => {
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
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
        scrollTrigger: {
          trigger: el.querySelector('.cards-container'),
          start: "top 85%",
        }
      }
    );
  }, []);

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 md:py-28 bg-sage-50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="section-header text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">Voces que inspiran</h2>
          <p className="text-lg text-slate-600">
            Agradezco profundamente la confianza de quienes me permiten acompañarlos en sus procesos de cambio.
          </p>
        </div>

        <div className="cards-container grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col relative"
            >
              <Quote className="text-primary-200 absolute top-6 right-6" size={48} />
              <p className="text-slate-600 text-lg leading-relaxed italic mb-8 relative z-10">
                "{item.text}"
              </p>
              <div className="mt-auto">
                <div className="font-bold text-slate-800 text-lg">{item.author}</div>
                <div className="text-primary-600 text-sm font-medium">{item.modality}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
