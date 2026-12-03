# Arquitectura de TaskFlow Solutions

## Enfoque

El backend utiliza una arquitectura por capas. Cada capa tiene una responsabilidad delimitada y se comunica con la siguiente mediante funciones explícitas.

| Capa | Responsabilidad |
|---|---|
| Rutas | Define método, URL y middlewares asociados. |
| Controladores | Traduce la solicitud HTTP a una operación de servicio y construye la respuesta. |
| Servicios | Aplica reglas de negocio: existencia y estado activo del usuario, paginación y errores. |
| Modelos | Ejecuta consultas SQL parametrizadas y transforma el resultado de MySQL. |
| Middlewares | Valida entradas, aplica seguridad, registra solicitudes y centraliza errores. |
| Configuración | Carga variables de entorno, crea el pool y expone Swagger. |
| Eventos | Emite eventos Socket.IO después de completar operaciones de persistencia. |

## Flujo de una solicitud

1. Express recibe la solicitud y aplica Helmet, CORS, límite de cuerpo, Morgan y JSON parser.
2. La ruta ejecuta validadores de parámetros, consulta o cuerpo.
3. El controlador invoca el servicio correspondiente.
4. El servicio verifica reglas de negocio y delega al modelo.
5. El modelo usa `mysql2/promise` con parámetros separados del SQL.
6. El controlador devuelve una respuesta estandarizada y, si corresponde, emite un evento.
7. Los errores llegan al middleware central, que no expone stack traces, SQL ni credenciales.

## Decisiones relevantes

- Se usa un pool de conexiones para evitar abrir una conexión por solicitud.
- `usuario_id` acepta `NULL` para representar tareas sin asignar.
- Las asignaciones nuevas solo aceptan usuarios existentes y activos.
- El entorno de pruebas exige que el nombre de la base contenga `test`.
- La autenticación no está implementada porque el alcance es un prototipo académico local.

## Componentes

El código ejecutable está en `src/`; `server.js` crea el servidor HTTP y conecta Socket.IO. `src/app.js` exporta la aplicación sin escuchar un puerto, lo que permite usar Supertest sin iniciar un proceso externo.
