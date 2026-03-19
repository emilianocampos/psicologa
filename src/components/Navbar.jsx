import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      // If we are not on the home page, the link should navigate us home first 
      // This is basic handling, more robust handling would redirect and then scroll
    } else {
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const navLinks = [
    { name: 'Inicio', id: 'home' },
    { name: 'Servicios', id: 'services' },
    { name: 'Áreas', id: 'areas' },
    { name: 'Testimonios', id: 'testimonials' },
    { name: 'Contacto', id: 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
        <Link to="/" className="text-2xl font-semibold text-primary-800 tracking-tight">
          Dr. Martín Alvarez
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            location.pathname === '/' ? (
              <button 
                key={link.id} 
                onClick={() => handleNavClick(link.id)}
                className="text-slate-600 hover:text-primary-600 font-medium transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ) : (
              <Link
                key={link.id}
                to={`/#${link.id}`}
                className="text-slate-600 hover:text-primary-600 font-medium transition-colors"
              >
                {link.name}
              </Link>
            )
          ))}
          <button 
            onClick={() => handleNavClick('contact')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm hover:shadow-md"
          >
            Agendar Sesión
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Open */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 flex flex-col py-4 px-6 gap-4">
          {navLinks.map((link) => (
            <button 
              key={link.id} 
              onClick={() => handleNavClick(link.id)}
              className="text-left text-lg text-slate-700 font-medium py-2 border-b border-slate-50"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNavClick('contact')}
            className="bg-primary-600 text-white text-center py-3 rounded-xl font-medium mt-2"
          >
            Agendar Sesión
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
