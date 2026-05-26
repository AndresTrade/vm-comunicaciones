import { withAuth } from "next-auth/middleware";

// El middleware envuelve tu aplicación para verificar el token JWT
export default withAuth({
  pages: {
    // Si el usuario no tiene token o es inválido, lo pateamos a esta ruta
    signIn: "/login",
  },
});

// Definimos la "Zona Cero" (Las rutas que el middleware debe vigilar)
export const config = {
  // El asterisco asegura que si en el futuro creas sub-rutas como /admin/configuracion, 
  // también nazcan blindadas por defecto.
  matcher: ["/admin/:path*"],
};