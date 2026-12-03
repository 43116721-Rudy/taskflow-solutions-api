const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'TaskFlow Solutions API',
    version: '1.0.0',
    description: 'API académica para la gestión colaborativa de tareas y usuarios.'
  },
  servers: [{ url: 'http://localhost:3000', description: 'Servidor local' }],
  tags: [
    { name: 'Estado', description: 'Verificación del servicio' },
    { name: 'Usuarios', description: 'Gestión de usuarios' },
    { name: 'Tareas', description: 'Gestión, filtros y asignación de tareas' }
  ],
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 }, nombre: { type: 'string', example: 'Ana Torres' },
          correo: { type: 'string', format: 'email', example: 'ana.torres@example.com' },
          estado: { type: 'string', enum: ['activo', 'inactivo'], example: 'activo' },
          fecha_creacion: { type: 'string', format: 'date-time' }, fecha_actualizacion: { type: 'string', format: 'date-time' }
        }
      },
      Task: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 }, titulo: { type: 'string', minLength: 3, maxLength: 150, example: 'Diseñar base de datos' },
          descripcion: { type: 'string', nullable: true, example: 'Crear el modelo entidad-relación' },
          prioridad: { type: 'string', enum: ['baja', 'media', 'alta'], example: 'alta' },
          estado: { type: 'string', enum: ['pendiente', 'en_proceso', 'completado'], example: 'pendiente' },
          usuario_id: { type: 'integer', nullable: true, example: 1 }, usuario_nombre: { type: 'string', nullable: true },
          fecha_creacion: { type: 'string', format: 'date-time' }, fecha_actualizacion: { type: 'string', format: 'date-time' }
        }
      },
      Error: {
        type: 'object', properties: { success: { type: 'boolean', example: false }, message: { type: 'string' }, errors: { type: 'array', items: { type: 'object', properties: { campo: { type: 'string' }, mensaje: { type: 'string' } } } } }
      }
    }
  },
  paths: {
    '/': {
      get: { tags: ['Estado'], summary: 'Ruta de bienvenida', responses: { 200: { description: 'Servicio disponible' } } }
    },
    '/api/health': {
      get: { tags: ['Estado'], summary: 'Estado del servidor y de la base de datos', responses: { 200: { description: 'Servicio saludable' }, 503: { description: 'Base de datos no disponible' } } }
    },
    '/api/usuarios': {
      get: { tags: ['Usuarios'], summary: 'Listar usuarios', responses: { 200: { description: 'Usuarios encontrados' } } },
      post: {
        tags: ['Usuarios'], summary: 'Registrar usuario', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['nombre', 'correo'], properties: { nombre: { type: 'string', example: 'María López' }, correo: { type: 'string', example: 'maria.lopez@example.com' }, estado: { type: 'string', enum: ['activo', 'inactivo'] } } } } } },
        responses: { 201: { description: 'Usuario creado' }, 400: { description: 'Datos inválidos', content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } } }, 409: { description: 'Correo duplicado' } }
      }
    },
    '/api/usuarios/{id}': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 }, example: 1 }],
      get: { tags: ['Usuarios'], summary: 'Consultar usuario', responses: { 200: { description: 'Usuario encontrado' }, 404: { description: 'No encontrado' } } },
      put: {
        tags: ['Usuarios'], summary: 'Actualizar usuario', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['nombre', 'correo', 'estado'], properties: { nombre: { type: 'string' }, correo: { type: 'string', format: 'email' }, estado: { type: 'string', enum: ['activo', 'inactivo'] } } } } } },
        responses: { 200: { description: 'Usuario actualizado' }, 400: { description: 'Datos inválidos' }, 404: { description: 'No encontrado' }, 409: { description: 'Correo duplicado' } }
      }
    },
    '/api/usuarios/{id}/estado': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      patch: { tags: ['Usuarios'], summary: 'Activar o desactivar usuario', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['estado'], properties: { estado: { type: 'string', enum: ['activo', 'inactivo'] } } } } } }, responses: { 200: { description: 'Estado actualizado' }, 400: { description: 'Datos inválidos' }, 404: { description: 'No encontrado' } } }
    },
    '/api/usuarios/{id}/tareas': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      get: { tags: ['Usuarios'], summary: 'Consultar tareas asignadas a un usuario', parameters: [{ $ref: '#/components/parameters/Page' }, { $ref: '#/components/parameters/Limit' }], responses: { 200: { description: 'Tareas encontradas' }, 404: { description: 'Usuario no encontrado' } } }
    },
    '/api/tareas': {
      get: {
        tags: ['Tareas'], summary: 'Listar, filtrar y buscar tareas', parameters: [
          { $ref: '#/components/parameters/Estado' }, { $ref: '#/components/parameters/Prioridad' }, { name: 'usuario_id', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'buscar', in: 'query', schema: { type: 'string', maxLength: 150 }, description: 'Busca coincidencias en el título' }, { $ref: '#/components/parameters/Page' }, { $ref: '#/components/parameters/Limit' }
        ], responses: { 200: { description: 'Tareas encontradas' }, 400: { description: 'Filtros inválidos' } }
      },
      post: {
        tags: ['Tareas'], summary: 'Registrar tarea', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['titulo'], properties: { titulo: { type: 'string', minLength: 3, maxLength: 150 }, descripcion: { type: 'string', nullable: true }, prioridad: { type: 'string', enum: ['baja', 'media', 'alta'] }, estado: { type: 'string', enum: ['pendiente', 'en_proceso', 'completado'] }, usuario_id: { type: 'integer', nullable: true } }, example: { titulo: 'Preparar documentación', descripcion: 'Completar manual de instalación', prioridad: 'media', estado: 'pendiente', usuario_id: 1 } } } } },
        responses: { 201: { description: 'Tarea creada' }, 400: { description: 'Datos inválidos' }, 404: { description: 'Usuario inexistente' }, 409: { description: 'Usuario inactivo' } }
      }
    },
    '/api/tareas/{id}': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      get: { tags: ['Tareas'], summary: 'Consultar tarea', responses: { 200: { description: 'Tarea encontrada' }, 404: { description: 'No encontrada' } } },
      put: { tags: ['Tareas'], summary: 'Actualizar completamente una tarea', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Task' } } } }, responses: { 200: { description: 'Tarea actualizada' }, 400: { description: 'Datos inválidos' }, 404: { description: 'No encontrada' }, 409: { description: 'Usuario inactivo' } } },
      delete: { tags: ['Tareas'], summary: 'Eliminar tarea', responses: { 204: { description: 'Tarea eliminada' }, 404: { description: 'No encontrada' } } }
    },
    '/api/tareas/{id}/estado': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      patch: { tags: ['Tareas'], summary: 'Actualizar estado de una tarea', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['estado'], properties: { estado: { type: 'string', enum: ['pendiente', 'en_proceso', 'completado'] } } } } } }, responses: { 200: { description: 'Estado actualizado' }, 400: { description: 'Datos inválidos' }, 404: { description: 'No encontrada' } } }
    },
    '/api/tareas/{id}/asignar': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer', minimum: 1 } }],
      patch: { tags: ['Tareas'], summary: 'Asignar, reasignar o desasignar tarea', requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['usuario_id'], properties: { usuario_id: { type: 'integer', nullable: true, example: 1 } } } } } }, responses: { 200: { description: 'Asignación actualizada' }, 404: { description: 'Tarea o usuario no encontrado' }, 409: { description: 'Usuario inactivo' } } }
    }
  }
};

swaggerSpec.components.parameters = {
  Page: { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
  Limit: { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
  Estado: { name: 'estado', in: 'query', schema: { type: 'string', enum: ['pendiente', 'en_proceso', 'completado'] } },
  Prioridad: { name: 'prioridad', in: 'query', schema: { type: 'string', enum: ['baja', 'media', 'alta'] } }
};

module.exports = swaggerSpec;
