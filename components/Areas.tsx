import Section from './Section';

const areas = [
  {
    title: 'Derecho Penal',
    desc: 'Defendemos sus derechos y su libertad con estrategias procesales rigurosas. Le asistimos en cada etapa del proceso penal, garantizando una representación justa y comprometida para proteger su integridad.'
  },
  {
    title: 'Violencia Familiar',
    desc: 'Actuamos con la urgencia y sensibilidad que estos casos requieren. Gestionamos medidas de protección, exclusión del hogar y todo lo necesario para resguardar su seguridad y la de su familia de forma inmediata.'
  },
  {
    title: 'Derecho Sucesorio',
    desc: 'Protegemos el patrimonio y la voluntad de sus seres queridos. Le guiamos en procesos de declaratoria de herederos, testamentos y adjudicación de bienes, buscando siempre evitar conflictos y agilizar los trámites.'
  },
  {
    title: 'Derecho de Familia',
    desc: 'Abordamos divorcios, régimen de comunicación, cuotas alimentarias y responsabilidad parental con un enfoque conciliador pero firme, priorizando siempre el bienestar de los menores y la equidad entre las partes.'
  },
  {
    title: 'Derecho Laboral',
    desc: 'Defendemos los derechos del trabajador. Desde despidos injustificados hasta reclamos por condiciones laborales, trabajamos para que reciba la indemnización y el trato justo que le corresponde por ley.'
  },
  {
    title: 'Amparos',
    desc: 'Somos su herramienta más eficaz contra los actos arbitrarios de la autoridad o de particulares que vulneren sus derechos constitucionales. Actuamos con celeridad para restablecer sus garantías fundamentales.'
  }
];

export default function Areas() {
  return (
    <div className="relative">
      {/* Imagen lateral - Solo visible en desktop */}
      <div className="hidden xl:block absolute left-0 w-[20%] h-full">
        <img
          src="/martillo-en-la-mesa-en-la-sala-del-tribunal.jpg"
          alt="Martillo en la mesa del tribunal - Servicios legales especializados Gutiérrez Martínez & Asociados"
          className="w-full h-full object-cover border-r border-black"
          loading="lazy"
          width={300}
          height={400}
        />
      </div>
      
      {/* Contenido principal */}
      <div className="xl:ml-[20%] xl:w-[80%]">
        <section id="areas" className="section relative">
          {/* Header con imagen en móvil/tablet */}
          <div className="mb-8 sm:mb-12">
            <div className="container-prose">
              <div className="text-center lg:text-left">
                <h2 className="section-title">Soluciones Legales Especializadas para Proteger lo que Más le Importa.</h2>
                <p className="section-subtitle mt-2">Nuestra especialización abarca las áreas más importantes del derecho, garantizando una defensa integral y estratégica para cada situación personal y familiar.</p>
              </div>
              
              {/* Imagen en móvil/tablet */}
              <div className="mt-6 sm:mt-8 xl:hidden">
                <div className="max-w-md mx-auto lg:mx-0">
                  <img
                    src="/martillo-en-la-mesa-en-la-sala-del-tribunal.jpg"
                    alt="Martillo en la mesa del tribunal - Servicios legales especializados Gutiérrez Martínez & Asociados"
                    className="w-full h-48 sm:h-64 object-cover rounded-lg border border-black shadow-md"
                    loading="lazy"
                    width={400}
                    height={256}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Grid de servicios */}
          <div className="animate-fadeInUp">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-black">
              {areas.map((a, index) => (
                <div 
                  key={a.title} 
                  className={`p-4 sm:p-6 border-r border-b border-black flex flex-col transition-smooth hover:scale-105 animate-slide-in-bottom`}
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <h3 className="title-raleway text-sm sm:text-base lg:text-lg">{a.title}</h3>
                  <p className="text-muted mt-2 flex-grow text-xs sm:text-sm lg:text-base">{a.desc}</p>
                  <a 
                    href="#contacto" 
                    className="btn-primary mt-4 w-full text-center transition-smooth hover:scale-105 text-xs sm:text-sm"
                  >
                    Consultar
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


