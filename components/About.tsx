import Section from './Section';

export default function About() {
  return (
    <section id="quienes-somos" className="section relative">
      <div className="text-center mb-8 sm:mb-12 w-full px-4 max-w-6xl mx-auto">
        <h2 className="section-title">Un Estudio Jurídico que Prioriza a las Personas.</h2>
        <p className="text-muted mt-2 text-sm sm:text-base lg:text-lg max-w-none">En Gutiérrez Martínez & Asociados, bajo la dirección de la abogada Luciana Gutiérrez, entendemos que detrás de cada caso hay una historia personal y una necesidad de ser escuchado. Somos un equipo de profesionales dedicados a ofrecer soluciones legales efectivas con un enfoque humano, cercano y totalmente transparente.</p>
      </div>
      <div className="container-prose">
      {/* Círculo gradiente verde oliva moviéndose */}
      <div className="absolute -bottom-8 left-8 w-64 h-64 bg-gradient/60 rounded-full blur-3xl pointer-events-none animate-floatAround"></div>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 h-full">
        <div className="space-y-6 animate-slide-in-left">
          <p className="text-sm sm:text-base lg:text-lg animate-slide-in-bottom animate-delay-100">
            <strong>Misión:</strong> Nuestra misión es defender con integridad y excelencia los derechos de cada cliente, brindando una asesoría legal estratégica y sensible que garantice la protección de sus intereses y le devuelva la paz mental.
          </p>
          <p className="text-sm sm:text-base lg:text-lg animate-slide-in-bottom animate-delay-200">
            <strong>Valores Centrales:</strong> Actuamos con Compromiso inquebrantable, Sensibilidad ante su situación, Justicia como meta final e Integridad en cada paso del proceso. Estos pilares guían nuestra relación con usted y su caso.
          </p>
          <p className="text-sm sm:text-base lg:text-lg animate-slide-in-bottom animate-delay-300">
            <strong>Datos de Autoridad:</strong> Liderados por la Abogada Luciana Gutiérrez, nuestro estudio combina una sólida trayectoria en litigios complejos con una constante actualización académica para garantizar estrategias legales innovadoras y efectivas. Su confianza es nuestro mayor activo.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
            <div className="card p-3 sm:p-4 transition-smooth hover:scale-105 animate-scale-in animate-delay-200 flex flex-col justify-center items-center h-20 sm:h-24">
              <div className="text-lg sm:text-xl font-semibold">100+</div>
              <div className="text-xs sm:text-sm text-muted">Familias atendidas</div>
            </div>
            <div className="card p-3 sm:p-4 transition-smooth hover:scale-105 animate-scale-in animate-delay-300 flex flex-col justify-center items-center h-20 sm:h-24">
              <div className="text-lg sm:text-xl font-semibold">Especialización</div>
              <div className="text-xs sm:text-sm text-muted">Enfoque humano</div>
            </div>
            <div className="card p-3 sm:p-4 transition-smooth hover:scale-105 animate-scale-in animate-delay-400 flex flex-col justify-center items-center h-20 sm:h-24">
              <div className="text-lg sm:text-xl font-semibold">Transparencia</div>
              <div className="text-xs sm:text-sm text-muted">Total</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end animate-slide-in-right h-full">
          <div className="w-full h-full max-w-sm">
            <img
              src="/1677937796228.jpeg"
              alt="Abogada Luciana Gutiérrez - Directora de Gutiérrez Martínez & Asociados"
              className="w-full h-full object-cover object-bottom rounded-lg shadow-lg transition-smooth hover:scale-105"
              loading="lazy"
              width={400}
              height={600}
            />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}




