import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articles } from '../../data/articles';

gsap.registerPlugin(ScrollTrigger);

const BlogPreview = () => {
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
    <section ref={sectionRef} className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="section-header flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">Recursos y Artículos</h2>
            <p className="text-lg text-slate-600">
              Información, consejos y herramientas basadas en evidencia para cuidar tu salud mental.
            </p>
          </div>
          <button className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1 transition-colors">
            Ver blog completo <ChevronRight size={20} />
          </button>
        </div>

        <div className="cards-container grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article, index) => (
            <Link 
              to={`/blog/${article.slug}`}
              key={article.id}
              ref={el => cardsRef.current[index] = el}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="h-48 overflow-hidden relative shrink-0">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-primary-700 shadow-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary-600 transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between text-sm">
                  <span className="text-slate-400 font-medium">{article.readTime} lect.</span>
                  <span className="text-primary-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Leer más <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogPreview;
