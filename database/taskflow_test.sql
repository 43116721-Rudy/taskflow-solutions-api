CREATE DATABASE IF NOT EXISTS taskflow_test CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE taskflow_test;

DROP TABLE IF EXISTS tareas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL,
  estado ENUM('activo', 'inactivo') NOT NULL DEFAULT 'activo',
  fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id), UNIQUE KEY uq_usuarios_correo (correo), KEY idx_usuarios_estado (estado)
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
  PRIMARY KEY (id), KEY idx_tareas_estado (estado), KEY idx_tareas_prioridad (prioridad), KEY idx_tareas_usuario_id (usuario_id),
  CONSTRAINT fk_tareas_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO usuarios (nombre, correo, estado) VALUES
  ('Usuario Activo', 'activo@test.local', 'activo'),
  ('Usuario Inactivo', 'inactivo@test.local', 'inactivo'),
  ('Usuario Secundario', 'secundario@test.local', 'activo');

INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_id) VALUES
  ('Tarea pendiente de prueba', 'Registro inicial para pruebas.', 'alta', 'pendiente', 1),
  ('Tarea en proceso de prueba', 'Registro en proceso.', 'media', 'en_proceso', 3),
  ('Tarea completada de prueba', 'Registro completado.', 'baja', 'completado', NULL),
  ('Tarea sin asignar', 'Tarea para probar asignación.', 'alta', 'pendiente', NULL);
