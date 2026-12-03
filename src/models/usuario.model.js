const { query } = require('../config/database');

async function findAll() {
  return query(
    `SELECT u.id, u.nombre, u.correo, u.estado, u.fecha_creacion, u.fecha_actualizacion,
            COUNT(t.id) AS tareas_asignadas
       FROM usuarios u
       LEFT JOIN tareas t ON t.usuario_id = u.id
      GROUP BY u.id
      ORDER BY u.id ASC`
  );
}

async function findById(id) {
  const rows = await query('SELECT id, nombre, correo, estado, fecha_creacion, fecha_actualizacion FROM usuarios WHERE id = ?', [id]);
  return rows[0] || null;
}

async function create(user) {
  const result = await query('INSERT INTO usuarios (nombre, correo, estado) VALUES (?, ?, ?)', [user.nombre, user.correo, user.estado || 'activo']);
  return findById(result.insertId);
}

async function update(id, user) {
  await query('UPDATE usuarios SET nombre = ?, correo = ?, estado = ? WHERE id = ?', [user.nombre, user.correo, user.estado, id]);
  return findById(id);
}

async function updateState(id, estado) {
  await query('UPDATE usuarios SET estado = ? WHERE id = ?', [estado, id]);
  return findById(id);
}

module.exports = { findAll, findById, create, update, updateState };
