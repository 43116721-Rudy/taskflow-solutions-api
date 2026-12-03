const { query } = require('../config/database');

function buildWhere(filters = {}) {
  const conditions = [];
  const parameters = [];
  if (filters.estado) { conditions.push('t.estado = ?'); parameters.push(filters.estado); }
  if (filters.prioridad) { conditions.push('t.prioridad = ?'); parameters.push(filters.prioridad); }
  if (filters.usuario_id !== undefined && filters.usuario_id !== null) { conditions.push('t.usuario_id = ?'); parameters.push(Number(filters.usuario_id)); }
  if (filters.buscar) { conditions.push('t.titulo LIKE ?'); parameters.push(`%${filters.buscar.trim()}%`); }
  return { where: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '', parameters };
}

async function findAll(filters = {}) {
  const { where, parameters } = buildWhere(filters);
  const page = Number(filters.page || 1);
  const limit = Number(filters.limit || 10);
  const offset = (page - 1) * limit;
  const data = await query(
    `SELECT t.id, t.titulo, t.descripcion, t.prioridad, t.estado, t.usuario_id,
            t.fecha_creacion, t.fecha_actualizacion, u.nombre AS usuario_nombre,
            u.correo AS usuario_correo
       FROM tareas t
       LEFT JOIN usuarios u ON u.id = t.usuario_id
       ${where}
      ORDER BY t.id DESC
      LIMIT ? OFFSET ?`,
    [...parameters, limit, offset]
  );
  const countRows = await query(`SELECT COUNT(*) AS total FROM tareas t ${where}`, parameters);
  return { data, total: Number(countRows[0].total) };
}

async function findById(id) {
  const rows = await query(
    `SELECT t.id, t.titulo, t.descripcion, t.prioridad, t.estado, t.usuario_id,
            t.fecha_creacion, t.fecha_actualizacion, u.nombre AS usuario_nombre,
            u.correo AS usuario_correo
       FROM tareas t
       LEFT JOIN usuarios u ON u.id = t.usuario_id
      WHERE t.id = ?`,
    [id]
  );
  return rows[0] || null;
}

async function create(task) {
  const result = await query(
    `INSERT INTO tareas (titulo, descripcion, prioridad, estado, usuario_id)
     VALUES (?, ?, ?, ?, ?)`,
    [task.titulo, task.descripcion ?? null, task.prioridad || 'media', task.estado || 'pendiente', task.usuario_id ?? null]
  );
  return findById(result.insertId);
}

async function update(id, task) {
  await query(
    `UPDATE tareas
        SET titulo = ?, descripcion = ?, prioridad = ?, estado = ?, usuario_id = ?
      WHERE id = ?`,
    [task.titulo, task.descripcion ?? null, task.prioridad, task.estado, task.usuario_id ?? null, id]
  );
  return findById(id);
}

async function updateState(id, estado) {
  await query('UPDATE tareas SET estado = ? WHERE id = ?', [estado, id]);
  return findById(id);
}

async function assign(id, usuarioId) {
  await query('UPDATE tareas SET usuario_id = ? WHERE id = ?', [usuarioId, id]);
  return findById(id);
}

async function remove(id) {
  const result = await query('DELETE FROM tareas WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, update, updateState, assign, remove, buildWhere };
