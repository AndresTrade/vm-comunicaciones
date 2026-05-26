'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(''); // Limpiamos errores previos

    // Invocamos al motor de NextAuth configurado en [...nextauth]
    const result = await signIn('credentials', {
      redirect: false, // Previene recargas indeseadas para manejar el error en la UI
      email,
      password,
    });

    if (result?.error) {
      setError('Credenciales inválidas. Acceso denegado a la red de V&M.');
      setIsLoading(false);
    } else {
      // Si la firma criptográfica es correcta, forzamos el enrutamiento al panel
      router.push('/admin');
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-vm-light flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden border-t-4 border-vm-purple">
        
        <div className="p-8 text-center bg-gray-50 border-b border-gray-100">
          <div className="flex justify-center mb-4">
            <Image 
              src="/logo-vm.jpg" 
              alt="V&M Comunicaciones Logo" 
              width={180}  
              height={70} 
              className="object-contain h-14 w-auto" 
              priority
            />
          </div>
          <h2 className="text-2xl font-extrabold text-vm-dark">Acceso Restringido</h2>
          <p className="text-sm text-vm-dark/60 mt-1 font-medium">Portal Administrativo V&M</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {error && (
              <div className="bg-vm-red/10 border-l-4 border-vm-red p-4 rounded text-sm text-vm-red font-bold animate-pulse">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-vm-purple mb-2">Correo Corporativo</label>
              <input 
                type="email" 
                required 
                disabled={isLoading}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none transition-shadow disabled:opacity-50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@vmcomunicaciones.co"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-vm-purple mb-2">Clave de Seguridad</label>
              <input 
                type="password" 
                required 
                disabled={isLoading}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vm-cyan outline-none transition-shadow disabled:opacity-50"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-vm-dark text-white font-bold py-3 rounded-lg hover:bg-vm-purple transition-colors shadow-md flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Verificando...
                </>
              ) : (
                'Autenticar Conexión'
              )}
            </button>
            
          </form>
        </div>

        <div className="bg-gray-100 p-4 text-center text-xs text-gray-500 font-medium">
          Toda conexión está siendo monitoreada. El acceso no autorizado es un delito.
        </div>

      </div>
    </main>
  );
}