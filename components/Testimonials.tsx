"use client";
import Section from './Section';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      'En el momento más difícil de mi vida, la abogada Gutiérrez y su equipo me brindaron no solo una defensa legal impecable, sino también el apoyo y la calma que necesitaba. Su profesionalismo es excepcional.',
    author: 'C.L., Cliente de Derecho de Familia'
  },
  {
    quote:
      'Sufrí un despido injustificado y me sentía perdido. Me explicaron mis derechos con una claridad increíble y lucharon hasta conseguir la indemnización que me correspondía. Totalmente recomendables.',
    author: 'J.P., Cliente de Derecho Laboral'
  },
  {
    quote:
      'El profesionalismo y la seriedad con la que manejaron nuestro caso penal fue fundamental. Nos mantuvieron informados en todo momento y el resultado fue mucho mejor de lo que esperábamos. Eternamente agradecidos.',
    author: 'Familia R.G., Cliente de Derecho Penal'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonios" className="section relative">
      {/* Círculo gradiente verde oliva moviéndose */}
      <div className="absolute top-1/4 right-1/4 w-64 sm:w-80 h-64 sm:h-80 bg-gradient/70 rounded-full blur-3xl pointer-events-none animate-floatAround"></div>
      <div className="container-prose">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="section-title">La Experiencia de Nuestros Clientes es Nuestro Mejor Respaldo.</h2>
          <p className="section-subtitle mt-2">La mejor prueba de nuestra eficacia es la voz de quienes ya confiaron en nosotros.</p>
        </div>
        <div className="animate-fadeInUp">
          <div className="card p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <button 
                aria-label="Anterior" 
                className="p-2 sm:p-3 hover:bg-black/5 rounded-full transition-colors" 
                onClick={prev}
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <blockquote className="text-center max-w-3xl mx-auto px-4">
                <p className="text-sm sm:text-base lg:text-lg leading-relaxed">"{testimonials[index].quote}"</p>
                <footer className="mt-3 text-xs sm:text-sm text-muted">— {testimonials[index].author}</footer>
              </blockquote>
              <button 
                aria-label="Siguiente" 
                className="p-2 sm:p-3 hover:bg-black/5 rounded-full transition-colors" 
                onClick={next}
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            
            {/* Indicadores de testimonio */}
            <div className="flex justify-center gap-2 mb-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === index ? 'bg-accent' : 'bg-muted/30'
                  }`}
                  aria-label={`Ver testimonio ${i + 1}`}
                />
              ))}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-center text-xs sm:text-sm text-muted">
              <div className="card p-3 sm:p-4">
                Más de 100 familias y personas confían en nuestra gestión legal cada año.
              </div>
              <div className="card p-3 sm:p-4">
                Estrategias personalizadas para cada caso único.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


