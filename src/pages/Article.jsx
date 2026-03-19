import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { ArrowLeft, Clock } from 'lucide-react';

const Article = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="container mx-auto px-6 py-32 text-center min-h-[60vh]">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Artículo no encontrado</h1>
        <Link to="/" className="text-primary-600 font-medium hover:underline">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <article className="pb-24 pt-8 md:pt-16">
      <div className="container mx-auto px-6 max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-8 font-medium">
          <ArrowLeft size={20} /> Volver al blog
        </Link>
        
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">{article.category}</span>
            <span className="text-slate-500 flex items-center gap-1 text-sm"><Clock size={16} /> {article.readTime} de lectura</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 leading-tight tracking-tight">{article.title}</h1>
        </div>

        <img src={article.image} alt={article.title} className="w-full h-[300px] md:h-[450px] object-cover rounded-[2rem] shadow-lg mb-12" />

        <div className="max-w-none text-slate-600 space-y-6 text-lg md:text-xl leading-relaxed">
          {article.content.map((block, idx) => {
            if (block.type === 'p') return <p key={idx}>{block.text}</p>;
            if (block.type === 'h2') return <h2 key={idx} className="text-3xl font-bold text-slate-800 mt-12 mb-6 tracking-tight">{block.text}</h2>;
            if (block.type === 'h3') return <h3 key={idx} className="text-2xl font-bold text-slate-800 mt-10 mb-4 tracking-tight">{block.text}</h3>;
            if (block.type === 'quote') return (
              <blockquote key={idx} className="border-l-4 border-primary-500 pl-6 md:pl-8 py-3 my-10 bg-slate-50 rounded-r-2xl">
                <p className="italic text-slate-700 font-medium text-xl md:text-2xl leading-relaxed">
                  {block.text}
                </p>
              </blockquote>
            );
            if (block.type === 'ul') return (
              <ul key={idx} className="list-disc pl-6 space-y-3 marker:text-primary-500 my-8">
                {block.items.map((item, i) => <li key={i} className="pl-2">{item}</li>)}
              </ul>
            );
            return null;
          })}
        </div>
        
        <div className="mt-20 bg-sage-50 p-8 md:p-12 rounded-[2rem] border border-sage-100 text-center shadow-sm">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">¿Buscás acompañamiento profesional?</h3>
          <p className="text-slate-600 mb-8 max-w-lg mx-auto text-lg">Tomá el primer paso hacia tu bienestar emocional. Juntos podemos trabajar en herramientas personalizadas para vos.</p>
          <Link to="/#contact" className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-medium transition-all shadow-md hover:shadow-lg text-lg">
            Solicitar un turno
          </Link>
        </div>
      </div>
    </article>
  );
};

export default Article;
