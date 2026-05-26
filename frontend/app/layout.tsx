import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image"; // Importación del optimizador
import "./globals.css";

export const metadata: Metadata = {
  title: "V&M Comunicaciones | Infraestructura y Redes",
  description: "Consultoría técnica, administración de redes y monitoreo de infraestructura.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-vm-light text-vm-dark flex flex-col min-h-screen">
        
        <nav className="w-full bg-white border-b-4 border-vm-cyan shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            
            {/* Logo de V&M */}
            <Link href="/" className="flex items-center transition-transform hover:scale-105">
              <Image 
                src="/logo-vm.jpg" 
                alt="V&M Comunicaciones Logo" 
                width={280}  
                height={100} 
                className="object-contain w-auto h-20" 
                priority
              />
            </Link>
            
            {/* Menú Corporativo Unificado */}
            <div className="hidden md:flex space-x-6 lg:space-x-8 font-bold text-base items-center">
              <Link href="/" className="text-vm-dark hover:text-vm-cyan transition-colors">Servicios</Link>
              <Link href="/tecnologia" className="text-vm-dark hover:text-vm-cyan transition-colors border-b-2 border-transparent hover:border-vm-cyan">Stack Técnico</Link>
              <Link href="/tickets" className="bg-vm-cyan text-white px-7 py-3 rounded-lg hover:bg-vm-purple transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5">
                Portal de Solicitudes
              </Link>
            </div>

          </div>
        </nav>

        <div className="flex-grow">
          {children}
        </div>

        <footer className="w-full bg-vm-dark text-white text-center py-6">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} V&M Comunicaciones. Todos los derechos reservados.
          </p>
        </footer>

      </body>
    </html>
  );
}