import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1">
            <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight">Dr. Martín Alvarez</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Acompañamiento psicológico profesional. Un espacio seguro para sanar y crecer.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Inicio</Link></li>
              <li><a href="/#services" className="hover:text-primary-400 transition-colors">Servicios</a></li>
              <li><a href="/#testimonials" className="hover:text-primary-400 transition-colors">Testimonios</a></li>
              <li><a href="/#contact" className="hover:text-primary-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary-400 shrink-0 mt-1" />
                <span>Av. Santa Fe 3200, Palermo<br/>Buenos Aires, Argentina (Ficticio)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary-400 shrink-0" />
                <span>+54 9 11 1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary-400 shrink-0" />
                <span>contacto@drmartinalvarez.com</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Horarios</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Lunes - Viernes:</span>
                <span className="text-white">09:00 - 20:00</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Sábados:</span>
                <span className="text-white">09:00 - 13:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Domingos:</span>
                <span className="text-white text-primary-400">Cerrado</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Martín Alvarez. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link to="/privacidad" className="hover:text-white transition-colors">Política de Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
