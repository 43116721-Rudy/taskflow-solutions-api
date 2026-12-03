const usuarioService = require('../services/usuario.service');
const { success } = require('../utils/response');

async function listar(req, res) {
  const users = await usuarioService.getUsers();
  res.json(success('Usuarios consultados correctamente', users));
}

async function obtener(req, res) {
  const user = await usuarioService.getUserById(req.params.id);
  res.json(success('Usuario consultado correctamente', user));
}

async function crear(req, res) {
  const user = await usuarioService.createUser(req.body);
  res.status(201).json(success('Usuario registrado correctamente', user));
}

async function actualizar(req, res) {
  const user = await usuarioService.updateUser(req.params.id, req.body);
  res.json(success('Usuario actualizado correctamente', user));
}

async function actualizarEstado(req, res) {
  const user = await usuarioService.updateUserState(req.params.id, req.body.estado);
  res.json(success('Estado del usuario actualizado correctamente', user));
}

async function listarTareas(req, res) {
  const result = await usuarioService.getUserTasks(req.params.id, req.query);
  res.json(success('Tareas del usuario consultadas correctamente', result.data, { pagination: result.pagination }));
}

module.exports = { listar, obtener, crear, actualizar, actualizarEstado, listarTareas };
