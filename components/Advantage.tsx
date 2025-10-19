import Section from './Section';

export default function Advantage() {
  return (
    <section id="ventaja" className="section relative bg-gradient/20">
      {/* Gradiente animado de fondo */}
      <div className="absolute inset-0 bg-gradient-to-br from-gradient/10 via-accent/5 to-gradient/15 pointer-events-none"></div>
      <div className="container-prose">
        <div className="mb-8 sm:mb-12 text-center lg:text-left">
          <h2 className="section-title text-primary">Su Caso, Nuestra Prioridad. Su Confianza, Nuestro Compromiso.</h2>
        </div>
        <div className="animate-fadeInUp">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-black/20 p-4 sm:p-6 shadow-lg transition-smooth hover:scale-105 animate-slide-in-bottom animate-delay-100">
              <h3 className="title-raleway text-primary text-sm sm:text-base lg:text-lg">Comunicación Directa y Transparente</h3>
              <p className="text-primary/80 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base">
                Usted hablará directamente con el abogado a cargo de su caso. Creemos en una comunicación clara, sin tecnicismos innecesarios, para que siempre esté informado sobre cada avance y decisión estratégica.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-black/20 p-4 sm:p-6 shadow-lg transition-smooth hover:scale-105 animate-slide-in-bottom animate-delay-200">
              <h3 className="title-raleway text-primary text-sm sm:text-base lg:text-lg">Alta Especialización y Enfoque Humano</h3>
              <p className="text-primary/80 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base">
                No somos un estudio generalista. Nuestra dedicación exclusiva a áreas clave del derecho nos permite ofrecer un conocimiento profundo y actualizado. Combinamos la excelencia técnica con la empatía que usted necesita.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-black/20 p-4 sm:p-6 shadow-lg transition-smooth hover:scale-105 animate-slide-in-bottom animate-delay-300 sm:col-span-2 lg:col-span-1">
              <h3 className="title-raleway text-primary text-sm sm:text-base lg:text-lg">Estrategia Personalizada y Honorarios Claros</h3>
              <p className="text-primary/80 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base">
                Cada caso es único y merece una estrategia diseñada a medida. Analizamos cada detalle para trazar el camino más efectivo. Desde el inicio, le presentaremos una estructura de honorarios clara y predecible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


