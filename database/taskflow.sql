CREATE DATABASE IF NOT EXISTS taskflow_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE taskflow_db;

DROP TABLE IF EXISTS tareas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_correo (correo),
  KEY idx_usuarios_estado (estado),
  KEY idx_usuarios_fecha_creacion (fecha_creacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE tareas (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  titulo VARCHAR(150) NOT NULL,
  descripcion TEXT NULL,
  prioridad ENUM('baja', 'media', 'alta') NOT NULL DEFAULT 'media',
  estado ENUM('pendiente', 'en_proceso', 'completado') NOT NULL DEFAULT 'pendiente',
  usuario_id INT UNSIGNED NULL,
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tareas_estado (estado),
  KEY idx_tareas_prioridad (prioridad),
  KEY idx_tareas_usuario_id (usuario_id),
  KEY idx_tareas_estado_prioridad (estado, prioridad),
  CONSTRAINT fk_tareas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO usuarios (nombre, correo, estado) VALUES
  ('Ana Torres', 'ana.torres@taskflow.local', 'activo'),
  ('Bruno Salazar', 'bruno.salazar@taskflow.local', 'activo'),
  ('Carla Mendoza', 'carla.mendoza@taskflow.local', 'inactivo'),
  ('Diego Ramos', 'diego.ramos@taskflow.local', 'activo'),
  ('Elena Vargas', 'elena.vargas@taskflow.local', 'activo');

INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_id) VALUES
  ('Diseñar base de datos', 'Crear el modelo entidad-relación del sistema.', 'alta', 'completado', 1),
  ('Configurar servidor Express', 'Preparar middlewares y rutas iniciales.', 'alta', 'en_proceso', 2),
  ('Implementar validadores', 'Validar datos de usuarios y tareas.', 'media', 'pendiente', 1),
  ('Documentar endpoints', 'Completar especificación OpenAPI.', 'media', 'pendiente', 4),
  ('Preparar colección Postman', 'Agregar solicitudes y pruebas automáticas.', 'baja', 'pendiente', 5),
  ('Revisar consultas SQL', 'Verificar consultas parametrizadas.', 'alta', 'en_proceso', 2),
  ('Configurar Socket.IO', 'Emitir eventos después de persistir cambios.', 'alta', 'completado', 4),
  ('Redactar manual de instalación', 'Documentar pasos para Windows y VS Code.', 'media', 'pendiente', NULL),
  ('Ejecutar pruebas unitarias', 'Validar servicios y reglas de negocio.', 'media', 'pendiente', 1),
  ('Preparar presentación', 'Organizar evidencias de la implementación.', 'baja', 'pendiente', NULL);
