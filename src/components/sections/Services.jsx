import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, User, Monitor } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: <User size={32} />,
    title: 'Terapia Individual',
    description: 'Un espacio personal y confidencial para explorar tus emociones, superar bloqueos y alcanzar tu máximo potencial. Trabajamos juntos basados en tus objetivos únicos.',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: <Users size={32} />,
    title: 'Terapia de Pareja',
    description: 'Mejorá la comunicación, reconstruí la confianza y encontrá nuevas formas de conectar con tu pareja en un entorno de respeto mutuo.',
    color: 'bg-rose-50 text-rose-600'
  },
  {
    icon: <Monitor size={32} />,
    title: 'Modalidad Online',
    description: 'Terapia desde la comodidad y seguridad de tu hogar. Sesiones por videollamada con la misma efectividad y profesionalismo que la atención presencial.',
    color: 'bg-sage-50 text-sage-600'
  }
];

const Services = () => {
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
      { y: 50, opacity: 0 },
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
    <section id="services" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="section-header text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">Mis Servicios</h2>
          <p className="text-lg text-slate-600">
            Ofrezco diferentes modalidades de atención adaptadas a tus necesidades, utilizando un enfoque cognitivo-conductual probado.
          </p>
        </div>

        <div className="cards-container grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
