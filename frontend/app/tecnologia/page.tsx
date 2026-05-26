'use client';

import Link from 'next/link';

const techStack = [
  {
    categoria: "Conectividad y Core de Red",
    fabricantes: "Cisco & MikroTik",
    normativas: "CCNA / CCNP / MTCNA",
    iso_anexo: "Anexo A.13",
    descripcion: "Ingeniería de tráfico avanzado en capas 1, 2 y 3. Estructuramos el sistema circulatorio de datos de su empresa bajo estándares de alta disponibilidad.",
    items: [
      "Segmentación de Red, VLANs y Aprovisionamiento IPv6",
      "Redundancia L2/L3: STP, VRRP y Etherchannel",
      "Enrutamiento Dinámico: OSPF, RIP y BGP",
      "Protocolos de Descubrimiento: LLDP y CDP"
    ],
    continuidad: "Convergencia de red en milisegundos. Ante una falla de hardware, el tráfico se re-enruta automáticamente evitando la parálisis operativa.",
    color: "from-blue-500 to-cyan-400"
  },
  {
    categoria: "Seguridad Perimetral (NGFW)",
    fabricantes: "Fortinet / Sophos / Palo Alto",
    normativas: "Defensa en Profundidad",
    iso_anexo: "Anexo A.12",
    descripcion: "Sistemas de protección perimetral de última generación. Actuamos como el sistema inmunológico de su infraestructura digital.",
    items: [
      "Filtrado de Tráfico mediante ACLs Estrictas",
      "IPS / IDS (Sistemas de Prevención de Intrusos)",
      "Inspección SSL/TLS y Deep Packet Inspection",
      "Sandboxing de Amenazas y SD-WAN Segura"
    ],
    continuidad: "Inmunidad ante Ransomware. Identificamos y aislamos procesos de cifrado no autorizados antes de que toquen el servidor de archivos.",
    color: "from-purple-600 to-blue-500"
  },
  {
    categoria: "NOC: Monitoreo y Análisis",
    fabricantes: "Detección Proactiva 24/7",
    normativas: "Gestión de Capacidad",
    iso_anexo: "Anexo A.16",
    descripcion: "Centro de Operaciones con visibilidad total. No esperamos a que algo falle; detectamos la degradación antes del colapso.",
    items: ["Análisis de Logs Forenses", "Captura de Paquetes (PCAP)", "SNMP / NetFlow Monitoring", "Dashboard de Salud en Vivo"],
    continuidad: "Reducción del MTTR (Mean Time To Repair). La visibilidad profunda nos permite resolver incidentes en minutos, no en horas.",
    color: "from-cyan-500 to-emerald-400"
  },
  {
    categoria: "Cloud: IAAS / PAAS / SAAS",
    fabricantes: "Microsoft Azure Partner",
    normativas: "Resiliencia Geo-Localizada",
    iso_anexo: "Anexo A.17",
    descripcion: "Migración y gestión de servicios en la nube. Escalabilidad infinita con la seguridad de un entorno corporativo privado.",
    items: ["Azure Virtual Machines", "Geo-Replicación de Datos", "Azure SQL Administrado", "Cloud Governance & Cost"],
    continuidad: "Recuperación ante Desastres (DRP). Si sus instalaciones físicas sufren un siniestro, su empresa sigue operando desde la nube de Azure.",
    color: "from-indigo-600 to-purple-500"
  }
];

export default function TecnologiaPage() {
  // Mantener el resto del componente igual (Header, Map de tarjetas, CSS, etc.)
  return (
    <main className="min-h-screen bg-[#050a10] pb-24 overflow-hidden">
      
      <style jsx>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .reveal-item {
          animation: reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .bg-mesh {
          background-image: radial-gradient(at 0% 0%, rgba(0, 188, 212, 0.15) 0, transparent 50%),
                            radial-gradient(at 100% 100%, rgba(103, 58, 183, 0.15) 0, transparent 50%);
        }
      `}</style>

      <section className="relative w-full py-28 px-4 bg-mesh border-b border-gray-800 text-center">
        <h1 className="reveal-item text-5xl md:text-7xl font-black text-white tracking-tighter" style={{ animationDelay: '0.1s' }}>
          ENGINEERING <span className="text-transparent bg-clip-text bg-gradient-to-r from-vm-cyan to-vm-purple">STACK</span>
        </h1>
        <p className="reveal-item text-lg md:text-xl text-gray-400 font-light mt-6" style={{ animationDelay: '0.2s' }}>
          Arquitecturas de defensa en profundidad alineadas con la norma <span className="text-white font-bold">ISO 27001</span>.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 -mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {techStack.map((tech, index) => (
          <div 
            key={index} 
            className="reveal-item group relative rounded-3xl p-[2px] transition-all duration-500 hover:-translate-y-2"
            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`}></div>

            <div className="relative bg-white h-full w-full rounded-[22px] p-8 md:p-10 flex flex-col z-10 shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="px-4 py-1.5 rounded-full bg-vm-dark text-vm-cyan text-[10px] font-black uppercase tracking-widest">
                  {tech.iso_anexo}
                </span>
              </div>

              <h2 className="text-3xl font-black text-vm-dark mb-1 tracking-tight group-hover:text-vm-purple transition-colors">
                {tech.categoria}
              </h2>
              <p className="text-vm-purple font-extrabold text-sm mb-6 uppercase">{tech.fabricantes}</p>

              <p className="text-gray-600 leading-relaxed mb-8 font-medium italic">
                {tech.descripcion}
              </p>

              <ul className="space-y-3 mb-10">
                {tech.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-vm-dark font-bold">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-vm-cyan to-vm-purple"></div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto bg-gray-50 p-6 rounded-2xl border border-gray-100 group-hover:border-vm-cyan/30 transition-colors shadow-inner">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-vm-purple text-lg">🛡️</span>
                  <h4 className="text-vm-dark text-xs font-black uppercase tracking-tighter">Business Continuity Impact:</h4>
                </div>
                <p className="text-gray-600 text-[13px] leading-snug italic font-medium">
                  &quot;{tech.continuidad}&quot;
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="max-w-4xl mx-auto mt-32 text-center px-4">
        <div className="bg-[#0d1520] p-12 rounded-[22px] border border-gray-800 space-y-6">
          <h3 className="text-3xl font-black text-white">¿Su infraestructura actual es <span className="text-vm-cyan">Resiliente?</span></h3>
          <Link href="/tickets?servicio=Auditoría%20Estratégica" className="bg-vm-cyan text-vm-dark px-12 py-5 rounded-full font-black text-lg hover:bg-white transition-all inline-block">
            INICIAR DIAGNÓSTICO TÉCNICO
          </Link>
        </div>
      </section>
    </main>
  );
}