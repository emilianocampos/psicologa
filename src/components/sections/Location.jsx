import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Monitor } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Location = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.fade-up'),
      { y: 30, opacity: 0 },
      { 
        y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 tracking-tight">Opciones de Atención</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Podemos llevar adelante tu proceso terapéutico de la manera que te resulte más cómoda, ya sea presencialmente en el consultorio o mediante videollamada desde cualquier lugar.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-200 hover:bg-white hover:shadow-md transition-all">
                <div className="bg-primary-100 text-primary-600 p-3 rounded-full shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Atención Presencial</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Av. Santa Fe 3200, Palermo<br/>
                    C1425 Buenos Aires, Argentina
                  </p>
                  <p className="text-sm text-slate-500 mt-2">Un espacio tranquilo y de fácil acceso, reservado exclusivamente para la reflexión.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-sage-200 hover:bg-white hover:shadow-md transition-all">
                <div className="bg-sage-100 text-sage-600 p-3 rounded-full shrink-0">
                  <Monitor size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Atención Online</h3>
                  <p className="text-slate-600 leading-relaxed">
                    A través de Zoom, Google Meet o videollamada de WhatsApp.
                  </p>
                  <p className="text-sm text-slate-500 mt-2">Ideal para pacientes en el interior del país, en el exterior o con agendas ajustadas.</p>
                </div>
              </div>
            </div>
            
          </div>
          
          <div className="fade-up h-full min-h-[400px] w-full bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-200 relative">
            {/* Embedded Google map mock / iframe */}
            <iframe 
              title="Ubicación Consultorio"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.811696414704!2d-58.4116854!3d-34.5836267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59cfd226a29%3A0x633dcc0fc394d6be!2sAv.%20Sta.%20Fe%203200%2C%20C1425BGW%20Cdad.%20Aut%C3%B3noma%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
              width="100%" 
              height="100%" 
              style={{border:0, position: 'absolute', top: 0, left: 0}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Location;
