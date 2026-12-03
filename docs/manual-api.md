# Manual de la API

Base URL: `http://localhost:3000`

Las respuestas exitosas tienen `{ success, message, data }`; las listas pueden incluir `pagination`. Los errores tienen `{ success: false, message, errors }`.

## Usuarios

### Registrar usuario

`POST /api/usuarios`

```json
{ "nombre": "Rosa Pérez", "correo": "rosa@example.com", "estado": "activo" }
```

Devuelve `201`. Un correo duplicado devuelve `409`.

### Actualizar estado

`PATCH /api/usuarios/1/estado`

```json
{ "estado": "inactivo" }
```

### Tareas asignadas

`GET /api/usuarios/1/tareas?page=1&limit=10`

## Tareas

### Registrar

`POST /api/tareas`

```json
{
  "titulo": "Revisar documentación",
  "descripcion": "Verificar ejemplos",
  "prioridad": "media",
  "estado": "pendiente",
  "usuario_id": 1
}
```

`titulo` es obligatorio. `usuario_id` puede omitirse o ser `null`; si tiene valor, el usuario debe existir y estar activo.

### Listar, filtrar y paginar

```text
GET /api/tareas
GET /api/tareas?estado=pendiente
GET /api/tareas?prioridad=alta
GET /api/tareas?usuario_id=1
GET /api/tareas?estado=en_proceso&prioridad=alta
GET /api/tareas?buscar=software&page=1&limit=10
```

`limit` acepta valores de 1 a 100.

### Actualizar completamente

`PUT /api/tareas/1`

```json
{
  "titulo": "Título actualizado",
  "descripcion": "Descripción actualizada",
  "prioridad": "alta",
  "estado": "en_proceso",
  "usuario_id": 1
}
```

### Cambiar estado

`PATCH /api/tareas/1/estado`

```json
{ "estado": "completado" }
```

### Asignar, reasignar o desasignar

`PATCH /api/tareas/1/asignar`

```json
{ "usuario_id": 2 }
```

Para desasignar: `{ "usuario_id": null }`.

### Eliminar

`DELETE /api/tareas/1` devuelve `204` sin cuerpo.

## Códigos HTTP

`200` consulta/actualización, `201` creación, `204` eliminación, `400` validación, `404` recurso inexistente, `409` conflicto y `500` error interno. La disponibilidad de la base en `/api/health` devuelve `503` si está caída.
