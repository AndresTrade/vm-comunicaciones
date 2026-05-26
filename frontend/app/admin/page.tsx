// Esta ruta debe ser dinámica para traer datos frescos en cada recarga
export const dynamic = 'force-dynamic';

// 1. CONTRATO DE DATOS (Interfase Estricta): Eliminamos el uso de 'any'
interface TicketLead {
  id: string;
  nombre: string;
  empresa: string | null;
  email: string;
  telefono: string | null;
  mensaje: string;
  estado: string;
  createdAt: string;
}

export default async function AdminDashboard() {
  // Inicializamos el array con el tipo correcto en lugar de dejarlo implícito
  let tickets: TicketLead[] = [];
  let error = null;

  try {
    const res = await fetch('http://127.0.0.1:3001/api/leads', { cache: 'no-store' });
    if (res.ok) {
      tickets = await res.json();
    } else {
      error = "Fallo al obtener los datos del servidor.";
    }
  } catch {
    // 2. CORRECCIÓN DE MEMORIA: Eliminamos la '(e)' inactiva.
    error = "Error de conexión con la API de Base de Datos.";
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        
        <header className="flex justify-between items-end mb-8 border-b-4 border-vm-purple pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-vm-dark">Panel Administrativo</h1>
            <p className="text-vm-dark/70 font-medium">Centro de control de prospectos y tickets</p>
          </div>
          <div className="text-sm font-bold bg-vm-cyan text-white px-4 py-2 rounded">
            Total Registros: {tickets.length}
          </div>
        </header>

        {error && (
          <div className="bg-vm-red text-white p-4 rounded mb-6 font-bold">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-vm-dark text-white">
              <tr>
                <th className="p-4 font-semibold">Fecha</th>
                <th className="p-4 font-semibold">Cliente / Empresa</th>
                <th className="p-4 font-semibold">Contacto</th>
                <th className="p-4 font-semibold">Requerimiento</th>
                <th className="p-4 font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-500 italic">
                    No hay tickets registrados en la base de datos.
                  </td>
                </tr>
              ) : (
                // 3. APLICACIÓN DEL TIPO: TypeScript ahora autocompletará y validará cada propiedad
                tickets.map((ticket: TicketLead) => (
                  <tr key={ticket.id} className="hover:bg-vm-light transition-colors">
                    <td className="p-4 whitespace-nowrap text-gray-600">
                      {new Date(ticket.createdAt).toLocaleDateString()} <br/>
                      <span className="text-xs">{new Date(ticket.createdAt).toLocaleTimeString()}</span>
                    </td>
                    <td className="p-4">
                      <p className="font-bold text-vm-purple">{ticket.nombre}</p>
                      {ticket.empresa && <p className="text-xs text-gray-500 uppercase">{ticket.empresa}</p>}
                    </td>
                    <td className="p-4">
                      <p className="text-vm-cyan font-medium">{ticket.email}</p>
                      {ticket.telefono && <p className="text-xs text-gray-600">{ticket.telefono}</p>}
                    </td>
                    <td className="p-4 max-w-xs truncate text-gray-700" title={ticket.mensaje}>
                      {ticket.mensaje}
                    </td>
                    <td className="p-4">
                      <span className="bg-vm-yellow/20 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold border border-vm-yellow">
                        {ticket.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </main>
  );
}