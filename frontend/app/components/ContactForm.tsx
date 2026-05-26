'use client'; // Directiva estricta: Este componente corre en el navegador

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ nombre: '', empresa: '', email: '', telefono: '', mensaje: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [ticket, setTicket] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('http://localhost:3001/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setTicket(data.ticket_id);
        setFormData({ nombre: '', empresa: '', email: '', telefono: '', mensaje: '' }); // Limpiamos
      } else {
        setStatus('error');
        console.error("Error del servidor:", data);
      }
    } catch (error) {
      setStatus('error');
      console.error("Fallo de red:", error);
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-vm-light border-l-4 border-vm-green p-6 rounded-lg shadow-md text-left w-full max-w-md mx-auto mt-8">
        <h3 className="text-xl font-bold text-vm-dark mb-2">Solicitud Recibida</h3>
        <p className="text-sm text-vm-dark/80 mb-4">Nuestro equipo técnico analizará su requerimiento.</p>
        <p className="font-mono text-xs bg-gray-200 p-2 rounded text-vm-purple break-all">
          Ticket ID: {ticket}
        </p>
        <button onClick={() => setStatus('idle')} className="mt-4 text-sm text-vm-cyan font-bold hover:underline">
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mt-8 space-y-4 text-left bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <div>
        <label className="block text-sm font-bold text-vm-purple mb-1">Nombre Completo *</label>
        <input required type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark" 
          value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Empresa</label>
          <input type="text" className="w-full p-2 border rounded focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark" 
            value={formData.empresa} onChange={e => setFormData({...formData, empresa: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold text-vm-purple mb-1">Teléfono</label>
          <input type="tel" className="w-full p-2 border rounded focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark" 
            value={formData.telefono} onChange={e => setFormData({...formData, telefono: e.target.value})} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-vm-purple mb-1">Correo Electrónico *</label>
        <input required type="email" className="w-full p-2 border rounded focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark" 
          value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
      </div>
      <div>
        <label className="block text-sm font-bold text-vm-purple mb-1">Requerimiento Técnico *</label>
        <textarea required rows={3} className="w-full p-2 border rounded focus:ring-2 focus:ring-vm-cyan outline-none text-vm-dark resize-none" 
          value={formData.mensaje} onChange={e => setFormData({...formData, mensaje: e.target.value})} placeholder="Ej. Auditoría de red, soporte técnico..."></textarea>
      </div>
      
      {status === 'error' && <p className="text-vm-red text-sm font-bold">Ocurrió un error al enviar la solicitud. Intente de nuevo.</p>}
      
      <button disabled={status === 'loading'} type="submit" className="w-full bg-vm-cyan text-white font-bold py-3 rounded hover:bg-vm-purple transition-colors disabled:opacity-50">
        {status === 'loading' ? 'Procesando...' : 'Solicitar Consultoría'}
      </button>
    </form>
  );
}