# TaskFlow Solutions API

API RESTful académica para gestionar tareas colaborativas, usuarios y notificaciones en tiempo real. El proyecto corresponde a la asignatura Desarrollo de Aplicaciones Web de Ingeniería de Sistemas e Informática de la Universidad Continental.

## Características

- Arquitectura backend por capas: rutas, controladores, servicios, modelos, middlewares y configuración.
- CRUD de tareas, asignación/reasignación y actualización de estados.
- Gestión complementaria de usuarios y consulta de tareas asignadas.
- Filtros combinables, búsqueda por título y paginación.
- Validación centralizada, respuestas JSON uniformes y manejo de errores.
- MySQL/MariaDB mediante `mysql2/promise` y consultas parametrizadas.
- Socket.IO con eventos `tarea:creada`, `tarea:actualizada`, `tarea:eliminada`, `tarea:estado_actualizado` y `tarea:asignada`.
- Swagger UI en `/api-docs`, colección Postman y cliente de demostración en `/socket-demo.html`.
- Pruebas Jest, Supertest y una base de datos independiente para integración.

## Tecnologías

Node.js, Express.js, JavaScript CommonJS, MySQL/MariaDB, mysql2, dotenv, Nodemon, Jest, Supertest, Swagger UI, Socket.IO, Helmet, CORS, Morgan y Git.

## Requisitos previos en Windows

1. Node.js LTS (20 o superior) y Visual Studio Code.
2. MySQL 8+ o MariaDB 10.4+; XAMPP también es compatible.
3. Git. Si Git está instalado pero `git` no se reconoce, agregar `C:\Program Files\Git\cmd` al `PATH` y reiniciar VS Code.

Comprobar desde PowerShell:

```powershell
node --version
npm.cmd --version
git --version
mysql --version
```

## Instalación

En PowerShell, desde la carpeta del proyecto:

```powershell
Copy-Item .env.example .env
npm.cmd install
```

Si PowerShell bloquea `npm.ps1`, usar siempre `npm.cmd` o cambiar la política de ejecución únicamente para el usuario mediante una terminal administrada por el usuario.

Crear las bases de datos. Estos comandos se ejecutan en la consola de MySQL/MariaDB, no en PowerShell:

```sql
SOURCE D:/proyectos/taskflow-solutions-api/database/taskflow.sql;
SOURCE D:/proyectos/taskflow-solutions-api/database/taskflow_test.sql;
```

También se puede abrir cada archivo en MySQL Workbench o phpMyAdmin. Ajustar `.env` y `.env.test` con las credenciales locales. No se incluyen credenciales reales en el repositorio.

## Ejecución

```powershell
npm.cmd run dev
# o
npm.cmd start
```

URLs:

- API: <http://localhost:3000>
- Health check: <http://localhost:3000/api/health>
- Swagger UI: <http://localhost:3000/api-docs>
- Demo Socket.IO: <http://localhost:3000/socket-demo.html>

## Pruebas

Las pruebas de integración cargan exclusivamente `taskflow_test` y rechazan nombres de base que no incluyan `test`.

```powershell
npm.cmd test
npm.cmd run test:unit
npm.cmd run test:integration
npm.cmd run test:coverage
```

Para ejecutar integración es indispensable que MySQL/MariaDB esté iniciado y que `.env.test` tenga credenciales válidas. El reporte se genera en `coverage/` y no se versiona.

## Postman

Importar `docs/TaskFlow.postman_collection.json` y `docs/TaskFlow.postman_environment.json`. Seleccionar el entorno `TaskFlow Local`. La colección actualiza automáticamente `usuario_id` y `tarea_id` a partir de respuestas de creación.

## Socket.IO

Abrir dos pestañas en `/socket-demo.html`. En otra herramienta ejecutar un POST, PUT, PATCH o DELETE de tareas. Las pestañas reciben los eventos después de la confirmación de la operación en la base de datos.

## Arquitectura

```text
Cliente/Postman/Swagger/Socket demo
             |
     Express + middlewares
             |
 Routes -> Controllers -> Services -> Models -> MySQL
                              |
                         Socket.IO
```

Los diagramas editables están en `docs/arquitectura.drawio` y `docs/modelo-entidad-relacion.drawio`.

## Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/health` | Verifica API y base de datos |
| GET/POST | `/api/usuarios` | Lista o registra usuarios |
| GET/PUT | `/api/usuarios/:id` | Consulta o actualiza un usuario |
| PATCH | `/api/usuarios/:id/estado` | Activa o desactiva usuario |
| GET | `/api/usuarios/:id/tareas` | Lista tareas asignadas |
| GET/POST | `/api/tareas` | Lista/filtra o registra tareas |
| GET/PUT/DELETE | `/api/tareas/:id` | Consulta, actualiza o elimina tarea |
| PATCH | `/api/tareas/:id/estado` | Cambia el estado |
| PATCH | `/api/tareas/:id/asignar` | Asigna, reasigna o desasigna |

## Solución de problemas

- `ECONNREFUSED 127.0.0.1:3306`: iniciar MySQL desde XAMPP/servicios de Windows y revisar `DB_HOST`, `DB_PORT`.
- `Access denied for user`: corregir `DB_USER` y `DB_PASSWORD` en `.env` y `.env.test`.
- `npm.ps1 no se puede cargar`: utilizar `npm.cmd`.
- `git no se reconoce`: agregar Git al `PATH` o usar la ruta completa `C:\Program Files\Git\cmd\git.exe`.
- `Cannot find module`: ejecutar `npm.cmd install` en una terminal con acceso al registro npm.
- La API inicia, pero `/api/health` responde 503: crear `taskflow_db` y revisar la conexión.

## Alcance académico y seguridad

Este es un prototipo académico para ejecución local. No implementa autenticación ni autorización porque no forman parte del requerimiento. Antes de un uso productivo deben incorporarse identidad, control de acceso por rol, gestión de secretos, auditoría, TLS, validación de origen y observabilidad.

## Git y GitHub

El historial local debe contener únicamente commits reales. Cuando exista un repositorio remoto autorizado:

```powershell
git remote add origin https://github.com/<usuario>/taskflow-solutions-api.git
git branch -M main
git push -u origin main
```

El repositorio remoto no se publica automáticamente.
