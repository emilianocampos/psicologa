import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.fade-up'),
      { y: 30, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        }
      }
    );
  }, []);

  const handleSubmit = (e) => {
    // Actually letting the form submit normally to formsubmit.co,
    // but we can animate a bit of feedback if we intercepted, 
    // though formsubmit has its own redirect.
    // For pure visual feedback in a real app, we might use JS fetch, 
    // but the prompt asked for "Formulario conectado a FormSubmit(https://formsubmit.co/) action='...'".
    // It will navigate away, but we can show a brief state.
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 max-w-4xl relative">
        
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-sage-100/50 rounded-full blur-3xl -z-10"></div>
        
        <div className="fade-up text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">Demos el primer paso</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hablemos sobre lo que estás buscando y cómo puedo acompañarte. 
            Completá el formulario o escribime por WhatsApp.
          </p>
        </div>

        <div className="fade-up bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12">
          <form 
            action="https://formsubmit.co/tuemail@email.com" 
            method="POST" 
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Optional FormSubmit configuration features */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="name">Nombre completo</label>
                <input 
                  type="text" 
                  id="name"
                  name="Nombre" 
                  required 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
                  placeholder="Ej: Ana García"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="Email" 
                  required 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
                  placeholder="ana@ejemplo.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700" htmlFor="message">Mensaje (opcional)</label>
              <textarea 
                id="message"
                name="Mensaje" 
                rows="4" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors resize-none"
                placeholder="¿En qué te puedo ayudar o qué horarios preferís?"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                isSubmitted 
                ? 'bg-sage-600 text-white' 
                : 'bg-primary-600 hover:bg-primary-700 text-white shadow-md hover:shadow-lg'
              }`}
            >
              {isSubmitted ? (
                <>
                  <CheckCircle size={20} /> Enviando...
                </>
              ) : (
                <>
                  <Send size={20} /> Enviar mensaje
                </>
              )}
            </button>
            <p className="text-xs text-center text-slate-400 mt-4">Tus datos están protegidos por secreto profesional.</p>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
