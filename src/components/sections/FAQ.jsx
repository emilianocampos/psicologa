import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "¿Cuánto dura cada sesión?",
    a: "Cada sesión, ya sea individual o de pareja, tiene una duración de 50 a 60 minutos."
  },
  {
    q: "¿Cómo es el pago y qué medios aceptás?",
    a: "Las sesiones se abonan mediante transferencia bancaria, Mercado Pago o efectivo antes de comenzar la consulta. Proveo recibo oficial para reintegros de prepagas."
  },
  {
    q: "¿Trabajás con obras sociales o prepagas?",
    a: "Actualmente trabajo de manera particular, sin embargo podés solicitar reintegros en tu prepaga presentando mis facturas."
  },
  {
    q: "¿Qué sucede si necesito cancelar un turno?",
    a: "Pido que las cancelaciones se realicen con al menos 24 horas de antelación para poder reorganizar la agenda sin costo adicional."
  }
];

const FAQ = () => {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelector('.fade-up'),
      { y: 30, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        }
      }
    );
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-6 max-w-3xl fade-up">
        
        <h2 className="text-3xl font-bold text-slate-800 mb-10 text-center tracking-tight">Preguntas Frecuentes</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-800 pr-4">{faq.q}</span>
                <ChevronDown 
                  className={`text-slate-400 transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                  size={20} 
                />
              </button>
              <div 
                className={`px-6 text-slate-600 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
