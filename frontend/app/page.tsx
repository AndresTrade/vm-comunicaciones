import ServicesGrid from './components/ServicesGrid';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center bg-gray-50 min-h-screen">
      
      {/* SECCIÓN HERO (Encabezado Vendedor B2B Corregido) */}
      <section className="w-full bg-vm-dark text-white py-20 px-4 text-center border-b-8 border-vm-cyan">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Infraestructura y Seguridad <br/>
            <span className="text-vm-cyan animate-pulse">a Nivel Corporativo</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-medium max-w-3xl mx-auto">
            No vendemos tecnología, garantizamos la continuidad de su negocio. Soluciones de ingeniería estructuradas para mitigar riesgos, optimizar recursos y proteger su información confidencial.
          </p>
          
          {/* ÚNICO BOTÓN (Anidado correctamente dentro del contenedor oscuro) */}
          <div className="pt-8">
            <Link 
              href="/tickets?servicio=Auditoría%20Estratégica" 
              className="bg-vm-cyan text-vm-dark font-bold text-lg px-8 py-4 rounded-full hover:bg-white hover:text-vm-purple transition-all duration-300 shadow-[0_0_15px_rgba(0,188,212,0.5)] hover:shadow-[0_0_25px_rgba(0,188,212,0.8)] inline-block hover:-translate-y-1"
            >
              Agendar Diagnóstico Estratégico
            </Link>
          </div>

        </div>
      </section>

      {/* CATÁLOGO DE SERVICIOS */}
      <ServicesGrid />

    </main>
  );
}