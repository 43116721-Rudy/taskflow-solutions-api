# Universidad Continental

## Ingeniería de Sistemas e Informática

### Asignatura: Desarrollo de Aplicaciones Web

### Proyecto: TaskFlow Solutions – API RESTful de Gestión de Tareas Colaborativas

**Estudiante:** Rudy Acero Ticona  
**Año:** 2026

---

## 1. Portada

El presente informe documenta el diseño y desarrollo de una API RESTful académica para organizar tareas colaborativas, usuarios y notificaciones de cambios en tiempo real.

## 2. Introducción

TaskFlow Solutions propone un backend modular para centralizar el registro, asignación, seguimiento y eliminación de tareas de un equipo. El proyecto aplica principios de separación de responsabilidades, persistencia relacional, validación de datos y pruebas automatizadas.

## 3. Descripción del problema

Cuando la información de trabajo se distribuye en mensajes o registros aislados, resulta difícil conocer responsables, prioridades y estados. Se requiere una API que exponga operaciones consistentes y que notifique cambios sin depender de consultas manuales repetitivas.

## 4. Objetivo general

Desarrollar una API RESTful en Node.js para gestionar tareas colaborativas con persistencia MySQL, validación, documentación y notificaciones en tiempo real.

## 5. Objetivos específicos

- Implementar una arquitectura backend por capas.
- Diseñar una relación uno a muchos entre usuarios y tareas.
- Exponer operaciones CRUD y endpoints de asignación/estado.
- Incorporar filtros, búsqueda y paginación.
- Proteger las consultas mediante parámetros y variables de entorno.
- Implementar pruebas unitarias y de integración.
- Documentar la API con OpenAPI, Postman y diagramas editables.

## 6. Requerimientos funcionales

El sistema registra, consulta, actualiza y elimina tareas; filtra por estado, prioridad y usuario; busca por título; pagina resultados; gestiona usuarios; evita asignaciones a usuarios inexistentes o inactivos; y emite eventos Socket.IO después de cambios exitosos.

## 7. Requerimientos no funcionales

Se consideran mantenibilidad, separación de responsabilidades, validación de entradas, respuestas uniformes, seguridad de cabeceras, CORS restringido, límite de solicitudes JSON, parametrización SQL, trazabilidad mediante logs y configuración independiente de pruebas.

## 8. Tecnologías utilizadas

Node.js, Express.js, JavaScript, MySQL/MariaDB, `mysql2/promise`, dotenv, Nodemon, Jest, Supertest, Swagger UI, Socket.IO, Helmet, CORS, Morgan y Git. Las versiones declaradas se encuentran en `package.json` y deben instalarse mediante `npm.cmd install`.

## 9. Diseño de la arquitectura backend

Las rutas reciben solicitudes y aplican validadores. Los controladores coordinan la respuesta HTTP. Los servicios contienen reglas de negocio y los modelos concentran SQL. Los middlewares aplican políticas transversales. Socket.IO se inicializa junto con el servidor HTTP y los controladores emiten eventos únicamente después de recibir una operación exitosa del servicio.

## 10. Diseño de la base de datos

`usuarios` contiene identificación, nombre, correo único, estado y marcas de tiempo. `tareas` contiene título, descripción, prioridad, estado, relación opcional con usuarios y marcas de tiempo. La clave foránea usa `ON DELETE SET NULL`, por lo que eliminar un usuario no elimina las tareas históricas: las deja sin asignar.

La base utiliza UTF8MB4 e InnoDB. Se crearon índices para estado, prioridad, usuario y combinaciones frecuentes. Los scripts `database/taskflow.sql` y `database/taskflow_test.sql` incluyen datos semilla reproducibles.

## 11. Desarrollo de la API RESTful

La API usa el prefijo `/api` y códigos HTTP diferenciados: `201` para creaciones, `204` para eliminación sin cuerpo, `400` para validación, `404` para inexistencia y `409` para conflictos de datos o reglas de asignación. El middleware de error evita revelar SQL, credenciales o stack traces.

## 12. Implementación del CRUD

El módulo de tareas implementa `GET`, `POST`, `PUT`, `PATCH` de estado, `PATCH` de asignación y `DELETE`. El módulo de usuarios implementa consulta, creación, actualización, estado y tareas asignadas. Los servicios verifican la existencia antes de actualizar o eliminar.

## 13. Implementación de filtros

Los filtros se combinan en una cláusula `WHERE` generada únicamente a partir de campos permitidos y con valores parametrizados. `buscar` utiliza coincidencia parcial sobre el título. La paginación limita `limit` a 100 y devuelve página, límite, total y total de páginas.

## 14. Actualización de tareas en tiempo real

Socket.IO publica `tarea:creada`, `tarea:actualizada`, `tarea:eliminada`, `tarea:estado_actualizado` y `tarea:asignada`. El cliente de demostración se encuentra en `public/socket-demo.html`. La emisión ocurre en el controlador después de que el servicio haya confirmado la persistencia.

## 15. Control de versiones con Git y GitHub

El proyecto incluye `.gitignore` para excluir dependencias, secretos, logs y coberturas. El historial debe generarse con commits reales durante el desarrollo. El remoto de GitHub no se agrega ni publica automáticamente; el procedimiento está documentado en el README.

## 16. Pruebas unitarias

Las pruebas de `tests/unit` cubren reglas de tareas y usuarios, identificadores, paginación, servicios con modelos simulados, errores de usuarios inexistentes/inactivos y emisión de eventos mediante un mock de Socket.IO.

## 17. Pruebas de integración

`tests/integration/tareas.integration.test.js` carga `database/taskflow_test.sql`, usa Supertest contra la aplicación Express y cubre creación, validaciones, consulta, actualización, estado, asignación, eliminación, filtros, paginación, correo duplicado y un evento real con `socket.io-client`. Su ejecución requiere el servicio MySQL/MariaDB activo.

## 18. Documentación Swagger y Postman

La especificación OpenAPI se configura en `src/config/swagger.js` y se publica en `/api-docs`. La colección importable se encuentra en `docs/TaskFlow.postman_collection.json`; su entorno define `base_url`, `usuario_id` y `tarea_id`.

## 19. Resultados obtenidos

La implementación de código, scripts y pruebas está contenida en el repositorio local. Los resultados numéricos de Jest y cobertura deben tomarse de una ejecución real en el entorno con dependencias instaladas y MySQL operativo. En la preparación actual no se declara un porcentaje ni un resultado de integración no verificado.

## 20. Conclusiones

La solución propuesta separa responsabilidades y permite extender reglas de negocio sin concentrarlas en las rutas. La base relacional garantiza integridad de asignaciones y la capa de eventos permite informar cambios a clientes conectados.

## 21. Recomendaciones

Para producción se recomienda incorporar autenticación, autorización, auditoría, migraciones versionadas, gestión segura de secretos, TLS, pruebas de carga, métricas, trazas, paginación de usuarios y políticas de respaldo.

## 22. Referencias bibliográficas

1. Node.js. *Node.js Documentation*. <https://nodejs.org/docs/latest/api/>
2. Express.js. *Express - Node.js web application framework*. <https://expressjs.com/>
3. MySQL. *MySQL 8.4 Reference Manual*. <https://dev.mysql.com/doc/refman/8.4/en/>
4. mysql2. *MySQL client for Node.js*. <https://sidorares.github.io/node-mysql2/>
5. Jest. *Jest Documentation*. <https://jestjs.io/docs/getting-started>
6. SuperTest. *Super-agent driven library for testing Node.js HTTP servers*. <https://github.com/ladjs/supertest>
7. OpenAPI Initiative. *OpenAPI Specification*. <https://spec.openapis.org/oas/latest.html>
8. Swagger. *Swagger UI Documentation*. <https://swagger.io/tools/swagger-ui/>
9. Socket.IO. *Socket.IO Documentation*. <https://socket.io/docs/v4/>
10. Git SCM. *Git Documentation*. <https://git-scm.com/doc>
