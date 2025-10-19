import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="section pt-32 sm:pt-40 md:pt-48 lg:pt-64 xl:pt-80 pb-16 sm:pb-20 md:pb-24 lg:pb-32 relative">
      {/* Línea divisoria central */}
      <div className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-black" />
      
      {/* Contenedor principal */}
      <div className="container-prose">
        {/* Layout responsive: móvil apilado, desktop lado a lado */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16 lg:items-center">
          {/* Texto - Izquierda en desktop, arriba en móvil */}
          <div className="text-center lg:text-left animate-slide-in-left flex flex-col justify-center">
            <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight leading-tight animate-slide-in-bottom animate-delay-200 mt-8 sm:mt-12 lg:mt-0 break-words">
              Defensa Legal Comprometida y Humana: Su Tranquilidad es Nuestra Causa.
            </h1>
            <p className="mt-2 sm:mt-3 text-base sm:text-lg md:text-xl lg:text-2xl text-muted animate-slide-in-bottom animate-delay-250 font-medium break-words">
              Nuestro trabajo no es solo ejercer el derecho, sino honrarlo: defendemos a las personas, protegemos sus derechos y buscamos justicia con sensibilidad y compromiso.
            </p>
            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start animate-slide-in-bottom animate-delay-400">
              <a href="#contacto" className="btn-primary transition-smooth hover:scale-105">
                Consulta Inmediata
                <ChevronRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
          
          {/* Imagen - Derecha en desktop, abajo en móvil */}
          <div className="mt-8 lg:mt-0 animate-slide-in-right">
            <div className="flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl animate-scale-in animate-delay-300">
                <img
                  src="/vista-superior-de-los-elementos-de-orientacion-profesional-para-jueces.jpg"
                  alt="Estudio jurídico Gutiérrez Martínez & Asociados - Elementos de orientación profesional para jueces"
                  className="w-full h-64 sm:h-80 lg:h-96 xl:h-[28rem] object-cover object-center rounded-lg lg:rounded-none shadow-lg lg:shadow-md border border-black transition-smooth hover:scale-105"
                  loading="lazy"
                  width={400}
                  height={320}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
