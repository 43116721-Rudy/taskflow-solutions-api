# Manual de instalación y ejecución

## 1. Preparar Windows

Instalar Node.js LTS, MySQL/MariaDB y Visual Studio Code. Si se utiliza XAMPP, iniciar el módulo MySQL desde el panel de control. Abrir una terminal PowerShell en la carpeta del proyecto.

Verificar:

```powershell
node --version
npm.cmd --version
mysql --version
```

## 2. Instalar dependencias

```powershell
npm.cmd install
```

Si `npm` muestra un error de política de scripts, usar `npm.cmd`. Si el registro npm no es accesible, ejecutar el comando desde una terminal con conexión y permisos de usuario.

## 3. Crear bases de datos

Copiar plantillas:

```powershell
Copy-Item .env.example .env
Copy-Item .env.test.example .env.test
```

Abrir MySQL desde XAMPP, MySQL Workbench o `mysql.exe` y ejecutar:

```sql
SOURCE D:/proyectos/taskflow-solutions-api/database/taskflow.sql;
SOURCE D:/proyectos/taskflow-solutions-api/database/taskflow_test.sql;
```

Los scripts son recreables y eliminan las tablas del esquema indicado antes de cargar sus datos de prueba. Ejecutarlos solo sobre las bases correspondientes.

## 4. Configurar entorno

En `.env` colocar host, puerto, usuario, contraseña y `DB_NAME=taskflow_db`. En `.env.test` colocar `DB_NAME=taskflow_test`. No subir ninguno de estos archivos.

## 5. Iniciar la API

```powershell
npm.cmd run dev
```

Abrir `http://localhost:3000/api-docs`. Para detener Nodemon, presionar `Ctrl+C`.

## 6. Probar Socket.IO

1. Abrir `http://localhost:3000/socket-demo.html` en dos pestañas.
2. Registrar o modificar una tarea desde Swagger/Postman.
3. Verificar que ambas pestañas muestren el evento y el JSON recibido.

## 7. Pruebas automatizadas

```powershell
npm.cmd run test:unit
npm.cmd run test:integration
npm.cmd run test:coverage
```

La suite de integración recrea únicamente `taskflow_test`. Si la base no está disponible, la ejecución fallará con un error de conexión; no se debe cambiar `.env.test` para apuntar a `taskflow_db`.
