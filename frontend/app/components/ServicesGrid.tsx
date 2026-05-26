import Link from 'next/link';

export default function ServicesGrid() {
  const servicios = [
    {
      id: 1,
      titulo: "Consultoría y Auditoría en Ciberseguridad",
      icono: "🛡️",
      descripcion: "Protegemos el activo más valioso de su empresa: la información. Diseñamos e implementamos políticas de seguridad basadas en la norma ISO 27001, gestión de riesgos, mitigación de vulnerabilidades y arquitecturas de respaldo (In-situ y Cloud) para garantizar la continuidad de su negocio.",
      destacado: true
    },
    {
      id: 2,
      titulo: "Monitoreo Proactivo y Prevención (NOC)",
      icono: "👁️‍🗨️",
      descripcion: "Vigilancia inteligente 24/7 de su infraestructura. Detectamos anomalías, cuellos de botella y comportamientos inusuales en tiempo real para prevenir caídas operativas, ciberataques y filtraciones de información de adentro hacia afuera."
    },
    {
      id: 3,
      titulo: "Gestión de Accesos e Identidad Corporativa",
      icono: "🔐",
      descripcion: "Blindamos su red implementando servidores de registro y control estricto. Garantizamos el cumplimiento de la tríada de seguridad (Confidencialidad, Integridad y Disponibilidad) asegurando que solo el personal autorizado acceda a datos críticos."
    },
    {
      id: 4,
      titulo: "Arquitectura y Optimización de Redes",
      icono: "🌐",
      descripcion: "Diseñamos y reestructuramos el núcleo de conectividad de su empresa. Eliminamos la lentitud y las desconexiones creando infraestructuras robustas y escalables que crecen al mismo ritmo que su operación comercial."
    },
    {
      id: 5,
      titulo: "Automatización e Industria 4.0 (IoT)",
      icono: "⚙️",
      descripcion: "Conectamos el mundo físico con el digital. Implementamos soluciones de telemetría y control de dispositivos inteligentes para recopilar Big Data, optimizar procesos industriales y fomentar la toma de decisiones basada en datos exactos."
    },
    {
      id: 6,
      titulo: "Mesa de Ayuda y Soporte Especializado",
      icono: "👨🏻‍💻",
      descripcion: "Más que técnicos, somos un equipo de profesionales en seguridad de la información. Brindamos respaldo corporativo inmediato con un enfoque preventivo, resolviendo incidencias críticas antes de que afecten la productividad de su equipo."
    }
  ];

  return (
    <section className="w-full max-w-7xl mx-auto py-20 px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-vm-dark">Nuestro Portafolio de Soluciones</h2>
        <div className="w-24 h-1 bg-vm-purple mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicios.map((servicio) => (
          <div 
            key={servicio.id} 
            className={`group relative bg-white rounded-2xl p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl border ${servicio.destacado ? 'border-vm-cyan shadow-lg' : 'border-gray-200 shadow-sm'}`}
          >
            {/* Efecto de borde superior animado */}
            <div className="absolute top-0 left-0 w-full h-1 bg-vm-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl"></div>
            
            <div className="text-5xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              {servicio.icono}
            </div>
            
            <h3 className="text-xl font-bold text-vm-dark mb-4 group-hover:text-vm-purple transition-colors">
              {servicio.titulo}
            </h3>
            
            <p className="text-gray-600 leading-relaxed text-sm">
              {servicio.descripcion}
            </p>

            {/* Enlace con parámetros de URL inyectados */}
            <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Link href={`/tickets?servicio=${encodeURIComponent(servicio.titulo)}`} className="text-vm-cyan font-bold text-sm hover:text-vm-purple flex items-center gap-1">
                Solicitar evaluación <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}