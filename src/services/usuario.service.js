const usuarioModel = require('../models/usuario.model');
const tareaModel = require('../models/tarea.model');
const { AppError } = require('../utils/errors');

async function getUsers() { return usuarioModel.findAll(); }

async function getUserById(id) {
  const user = await usuarioModel.findById(Number(id));
  if (!user) throw new AppError('Usuario no encontrado', 404);
  return user;
}

async function createUser(payload) {
  try {
    return await usuarioModel.create({
      nombre: payload.nombre.trim(),
      correo: payload.correo.trim().toLowerCase(),
      estado: payload.estado || 'activo'
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') throw new AppError('El correo electrónico ya está registrado', 409);
    throw error;
  }
}

async function updateUser(id, payload) {
  await getUserById(id);
  try {
    return await usuarioModel.update(Number(id), {
      nombre: payload.nombre.trim(),
      correo: payload.correo.trim().toLowerCase(),
      estado: payload.estado
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') throw new AppError('El correo electrónico ya está registrado', 409);
    throw error;
  }
}

async function updateUserState(id, estado) {
  await getUserById(id);
  return usuarioModel.updateState(Number(id), estado);
}

async function getUserTasks(id, filters = {}) {
  await getUserById(id);
  const page = Number(filters.page || 1);
  const limit = Number(filters.limit || 10);
  const result = await tareaModel.findAll({ ...filters, usuario_id: Number(id), page, limit });
  return {
    data: result.data,
    pagination: { page, limit, total: result.total, totalPages: Math.ceil(result.total / limit) }
  };
}

module.exports = { getUsers, getUserById, createUser, updateUser, updateUserState, getUserTasks };
