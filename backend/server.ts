import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

// Unificación de conexión y motor
const prisma = new PrismaClient();
const fastify = Fastify({ logger: true });

// Seguridad y Accesibilidad
fastify.register(helmet);
fastify.register(cors, { origin: '*' });

// 1. RUTA RAÍZ: Identidad
fastify.get('/', async () => {
  return { 
    empresa: 'V&M Comunicaciones', 
    servicio: 'API Core Backend',
    estado: 'En linea y seguro',
    timestamp: new Date().toISOString()
  };
});

// 2. RUTA HEALTH: Monitoreo interno
fastify.get('/health', async (request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'V&M backend operativo', db_time: new Date().toISOString() };
  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ status: 'Fallo crítico de conexión a Base de Datos' });
  }
});

// 3. RUTA ADMINISTRATIVA (GET): Extracción de todos los registros
fastify.get('/api/leads', async (request, reply) => {
  try {
    const leads = await prisma.contactLead.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    });
    return reply.status(200).send(leads);
  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ error: "Fallo interno extrayendo los registros." });
  }
});

// 4. RUTA COMERCIAL (POST): Inserción de nuevos prospectos
fastify.post('/api/leads', async (request, reply) => {
  try {
    const { nombre, empresa, email, telefono, mensaje, servicio: bodyServicio } = request.body as any;

    if (!nombre || !email || !mensaje) {
      return reply.status(400).send({ error: "Rechazado: Faltan datos obligatorios (nombre, email, mensaje)." });
    }

    const nuevoLead = await prisma.contactLead.create({
      data: { nombre, empresa, email, telefono, mensaje }
    });

    // Extraer servicio del mensaje estructurado si no está presente en el body directamente
    let servicio = bodyServicio || '';
    if (!servicio && mensaje) {
      const match = mensaje.match(/^\[Requerimiento:\s*(.*?)\]/);
      if (match) {
        servicio = match[1];
      }
    }

    // Petición asíncrona hacia el Webhook de Google Sheets (no bloqueante)
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK;
    if (webhookUrl) {
      (async () => {
        try {
          const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, empresa, email, telefono, servicio })
          });
          if (!response.ok) {
            fastify.log.error(`Google Sheets Webhook respondió con código de estado: ${response.status}`);
          }
        } catch (err) {
          fastify.log.error('Fallo al conectar con el Webhook de Google Sheets:', err);
        }
      })();
    }

    return reply.status(201).send({ 
      success: true, 
      mensaje: "Solicitud registrada con éxito.", 
      ticket_id: nuevoLead.id 
    });

  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ error: "Fallo interno procesando la solicitud." });
  }
});

// Inicialización del motor
const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
    console.log('Servidor V&M corriendo en http://localhost:3001');
  } catch (err) {
    fastify.log.error(err);
    await prisma.$disconnect();
    process.exit(1);
  }
};

// Control de cierre seguro
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

// 5. RUTA DE AUTENTICACIÓN (POST): Verificación estricta de credenciales
fastify.post('/api/login', async (request, reply) => {
  try {
    const { email, password } = request.body as any;

    if (!email || !password) {
      return reply.status(400).send({ error: "Rechazado: Credenciales incompletas." });
    }

    // Buscamos al usuario por su correo
    const admin = await prisma.adminUser.findUnique({
      where: { email }
    });

    // Si no existe, aplicamos la regla de "Fallo Genérico" por seguridad (evita ataques de enumeración)
    if (!admin) {
      return reply.status(401).send({ error: "Acceso denegado: Credenciales inválidas." });
    }

    // Comparamos la contraseña en texto plano con el hash guardado
    const isValidPassword = await bcrypt.compare(password, admin.password);

    if (!isValidPassword) {
      return reply.status(401).send({ error: "Acceso denegado: Credenciales inválidas." });
    }

    // Autenticación exitosa. Devolvemos los datos del usuario (JAMÁS la contraseña)
    return reply.status(200).send({
      id: admin.id,
      nombre: admin.nombre,
      email: admin.email
    });

  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ error: "Fallo interno procesando la autenticación." });
  }
});

start();