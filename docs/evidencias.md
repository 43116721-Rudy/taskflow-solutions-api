# Evidencias para la presentación

No se incluyen capturas ficticias. Las siguientes evidencias deben obtenerse durante la ejecución real.

| # | Evidencia y procedimiento | Resultado esperado |
|---|---|---|
| 1 | Mostrar el árbol del proyecto en VS Code. | Capas y documentación visibles. |
| 2 | Abrir MySQL Workbench/phpMyAdmin y seleccionar `taskflow_db`. | Base creada. |
| 3 | Consultar `SELECT * FROM usuarios;` y `SELECT * FROM tareas;`. | 5 usuarios y 10 tareas semilla. |
| 4 | Ejecutar `npm.cmd run dev`. | Servidor en puerto 3000. |
| 5 | Ejecutar POST de tarea en Postman/Swagger. | HTTP 201 y JSON de tarea. |
| 6 | Ejecutar GET `/api/tareas`. | HTTP 200 y lista. |
| 7 | Ejecutar PUT `/api/tareas/:id`. | HTTP 200 y cambios. |
| 8 | Ejecutar PATCH `/asignar`. | Usuario asignado. |
| 9 | Ejecutar PATCH `/estado`. | Estado actualizado. |
| 10 | Ejecutar DELETE. | HTTP 204. |
| 11–14 | Ejecutar filtros por estado, prioridad, usuario y combinados. | Resultados cumplen el filtro. |
| 15 | Abrir dos pestañas de `/socket-demo.html` y modificar una tarea. | Evento visible en ambas. |
| 16 | Abrir `/api-docs`. | Swagger UI interactivo. |
| 17 | Ejecutar `npm.cmd run test:unit`. | Salida real de Jest. |
| 18 | Ejecutar `npm.cmd run test:integration`. | Casos HTTP reales contra `taskflow_test`. |
| 19 | Ejecutar `npm.cmd run test:coverage` y abrir `coverage/lcov-report/index.html`. | Porcentaje real. |
| 20 | Ejecutar `git log --oneline`. | Historial de commits reales. |
| 21 | Cuando se autorice publicar, abrir el repositorio GitHub. | Código visible en remoto. |
