'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const servicioSeleccionado = searchParams.get('servicio');

  const [formData, setFormData] = useState({ 
    nombre: '', 
    empresa: '', 
    email: '', 
    telefono: '', 
    servicio: 'Información General', // Valor por defecto
    mensaje: '' 
  });

  const [status, setStatus] = useState({ loading: false, error: '', success: false });

  // Efecto que escucha la URL y actualiza el select automáticamente
  useEffect(() => {
    if (servicioSeleccionado) {
      setFormData(prev => ({ ...prev, servicio: servicioSeleccionado }));
    }
  }, [servicioSeleccionado]);

  // Efecto para redireccionar al home tras 7 segundos de éxito
  useEffect(() => {
    if (status.success) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [status.success, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ loading: true, error: '', success: false });

    // Concatenamos el servicio al mensaje para no alterar la base de datos actual (Prisma)
    const mensajeEstructurado = `[Requerimiento: ${formData.servicio}]\n\n${formData.mensaje}`;

    try {
      const res = await fetch('http://127.0.0.1:3001/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          empresa: formData.empresa,
          email: formData.email,
          telefono: formData.telefono,
          mensaje: mensajeEstructurado
        }),
      });

      if (!res.ok) throw new Error("Fallo en la comunicación con el servidor.");
      
      setStatus({ loading: false, error: '', success: true });
      setFormData({ nombre: '', empresa: '', email: '', telefono: '', servicio: 'Información General', mensaje: '' });
      
    } catch (error) {
      setStatus({ loading: false, error: 'Hubo un problema al enviar su solicitud. Intente por teléfono.', success: false });
    }
  };

  if (status.success) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-vm-green max-w-md mx-auto mt-8 space-y-6 text-center">
        <div className="w-16 h-16 bg-vm-green/10 rounded-full flex items-center justify-center mx-auto">
          <span className="text-vm-green text-3xl font-bold">✓</span>
        </div>
        <div className="space-y-2">
          <h3 className="font-black text-2xl text-vm-dark">Solicitud Radicada con Éxito</h3>
          <p className="text-gray-600 font-medium text-sm">
            Nuestro equipo de ingeniería ha recibido su requerimiento. Nos pondremos en contacto a la brevedad.
          </p>
          <p className="text-xs text-gray-400 italic">
            Redireccionando al inicio automáticamente en unos segundos...
          </p>
        </div>
        <button 
          onClick={() => router.push('/')} 
          className="w-full bg-vm-dark text-white hover:bg-vm-purple font-black py-4 px-6 rounded-lg transition-all duration-300 shadow-md border-2 border-transparent hover:border-vm-cyan cursor-pointer"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 space-y-5 text-left">
      <h3 className="text-2xl font-bold text-vm-dark mb-6 border-b pb-2">Radicar Solicitud Técnica</h3>
      
      {status.error && <div className="text-vm-red text-sm font-bold bg-vm-red/10 p-3 rounded">{status.error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Nombre Completo *</label>
          <input required type="text" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50" 
            value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} placeholder="Ing. Carlos Pérez"/>
        </div>
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Empresa</label>
          <input type="text" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50" 
            value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})} placeholder="TechCorp S.A."/>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Correo Corporativo *</label>
          <input required type="email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50" 
            value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="carlos@empresa.com"/>
        </div>
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Teléfono Directo</label>
          <input type="tel" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50" 
            value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} placeholder="+57 300 000 0000"/>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-vm-purple mb-1">Servicio de Interés</label>
        <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50 font-medium"
          value={formData.servicio} onChange={e => setFormData({...formData, servicio: e.target.value})}>
          <option value="Información General">Información General / Otro</option>
          <option value="Consultoría y Auditoría en Ciberseguridad">Auditoría en Ciberseguridad (ISO 27001)</option>
          <option value="Monitoreo Proactivo y Prevención (NOC)">Monitoreo Proactivo de Red</option>
          <option value="Gestión de Accesos e Identidad Corporativa">Gestión de Accesos Corporativos</option>
          <option value="Arquitectura y Optimización de Redes">Arquitectura de Redes y Enrutamiento</option>
          <option value="Automatización e Industria 4.0 (IoT)">Telemetría e IoT</option>
          <option value="Mesa de Ayuda y Soporte Especializado">Mesa de Ayuda (Soporte Técnico)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold text-vm-purple mb-1">Detalle del Requerimiento *</label>
        <textarea required rows={4} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark bg-gray-50 resize-none" 
          value={formData.mensaje} onChange={e => setFormData({...formData, mensaje: e.target.value})} placeholder="Describa la infraestructura actual o el problema a mitigar..."></textarea>
      </div>
      
      <button type="submit" disabled={status.loading} className="w-full bg-vm-cyan text-white font-bold py-4 rounded-lg hover:bg-vm-purple transition-colors shadow-md disabled:opacity-50">
        {status.loading ? 'Procesando encriptación...' : 'Radicar Solicitud Segura'}
      </button>
    </form>
  );
}