const tareaModel = require('../models/tarea.model');
const usuarioModel = require('../models/usuario.model');
const { AppError } = require('../utils/errors');

async function ensureActiveUser(usuarioId) {
  if (usuarioId === null || usuarioId === undefined) return;
  const user = await usuarioModel.findById(Number(usuarioId));
  if (!user) throw new AppError('El usuario asignado no existe', 404);
  if (user.estado !== 'activo') throw new AppError('No se puede asignar la tarea a un usuario inactivo', 409);
}

async function getTasks(filters) {
  const page = Number(filters.page || 1);
  const limit = Number(filters.limit || 10);
  const result = await tareaModel.findAll({ ...filters, page, limit });
  return {
    data: result.data,
    pagination: { page, limit, total: result.total, totalPages: Math.ceil(result.total / limit) }
  };
}

async function getTaskById(id) {
  const task = await tareaModel.findById(Number(id));
  if (!task) throw new AppError('Tarea no encontrada', 404);
  return task;
}

async function createTask(payload) {
  await ensureActiveUser(payload.usuario_id);
  return tareaModel.create({
    ...payload,
    titulo: payload.titulo.trim(),
    descripcion: typeof payload.descripcion === 'string' ? payload.descripcion.trim() : payload.descripcion,
    usuario_id: payload.usuario_id ?? null
  });
}

async function updateTask(id, payload) {
  await getTaskById(id);
  await ensureActiveUser(payload.usuario_id);
  return tareaModel.update(Number(id), {
    ...payload,
    titulo: payload.titulo.trim(),
    descripcion: typeof payload.descripcion === 'string' ? payload.descripcion.trim() : payload.descripcion,
    usuario_id: payload.usuario_id ?? null
  });
}

async function updateTaskState(id, estado) {
  await getTaskById(id);
  return tareaModel.updateState(Number(id), estado);
}

async function assignTask(id, usuarioId) {
  await getTaskById(id);
  await ensureActiveUser(usuarioId);
  return tareaModel.assign(Number(id), usuarioId === null ? null : Number(usuarioId));
}

async function deleteTask(id) {
  await getTaskById(id);
  await tareaModel.remove(Number(id));
}

module.exports = { getTasks, getTaskById, createTask, updateTask, updateTaskState, assignTask, deleteTask, ensureActiveUser };
