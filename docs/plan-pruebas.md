# Plan de pruebas

## Objetivo

Comprobar las reglas de validación, la lógica de servicios, la integración HTTP/MySQL y la emisión de eventos Socket.IO.

## Alcance

- Unitarias: validadores, servicios, errores y emisor de eventos con mocks.
- Integración: endpoints de usuarios y tareas contra `taskflow_test`.
- Funcionales manuales: colección Postman, Swagger y página de demostración.

## Casos mínimos

| ID | Caso | Resultado esperado |
|---|---|---|
| U-01 | Crear tarea válida | Servicio devuelve tarea |
| U-02 | Título ausente | Error 400 |
| U-03 | Prioridad/estado inválido | Error 400 |
| U-04 | Usuario inexistente | Error 404 |
| U-05 | Usuario inactivo | Error 409 |
| I-01 | Listar y consultar tarea | 200 |
| I-02 | Crear tarea | 201 |
| I-03 | Actualizar y cambiar estado | 200 |
| I-04 | Asignar/reasignar | 200 |
| I-05 | Eliminar | 204 |
| I-06 | Filtros individuales y combinados | Contenido filtrado |
| I-07 | Paginación | Metadatos correctos |
| I-08 | Correo duplicado | 409 |
| E-01 | Crear tarea y observar Socket.IO | Evento posterior a persistencia |

## Ejecución

```powershell
npm.cmd run test:unit
npm.cmd run test:integration
npm.cmd run test:coverage
```

Los porcentajes deben tomarse del reporte real generado en `coverage/`; este documento no declara resultados que no hayan sido ejecutados en el entorno con MySQL disponible.
