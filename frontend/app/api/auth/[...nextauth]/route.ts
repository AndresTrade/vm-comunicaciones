import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "V&M Admin Access",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" }
      },
      async authorize(credentials) {
        // Validación de seguridad para evitar peticiones vacías
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // Conexión segura con el backend de Fastify
          const res = await fetch("http://127.0.0.1:3001/api/login", {
            method: 'POST',
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password
            }),
            headers: { "Content-Type": "application/json" }
          });

          // Si el backend (Fastify) valida correctamente la contraseña Bcrypt, devuelve OK
          if (res.ok) {
            const user = await res.json();
            return user; // NextAuth toma este usuario y crea el Token JWT seguro
          }
          
          // Si Fastify devuelve Error 401 (Acceso Denegado), retornamos null
          return null;

        } catch (error) {
          console.error("Error conectando con el backend de autenticación:", error);
          return null;
        }
      }
    })
  ],
  pages: {
    // Definimos la ruta personalizada para el panel de login visual
    signIn: '/login', 
  },
  session: {
    // Forzamos el uso de JWT (JSON Web Tokens) para no depender de sesiones en memoria
    strategy: "jwt", 
  },
  // Semilla de encriptación (debe coincidir con tu archivo .env.local)
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };