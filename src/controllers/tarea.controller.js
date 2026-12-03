const tareaService = require('../services/tarea.service');
const { success } = require('../utils/response');
const { emitTaskEvent } = require('../sockets/tarea.socket');

async function listar(req, res) {
  const result = await tareaService.getTasks(req.query);
  res.json(success('Tareas consultadas correctamente', result.data, { pagination: result.pagination }));
}

async function obtener(req, res) {
  const task = await tareaService.getTaskById(req.params.id);
  res.json(success('Tarea consultada correctamente', task));
}

async function crear(req, res) {
  const task = await tareaService.createTask(req.body);
  emitTaskEvent('tarea:creada', task);
  res.status(201).json(success('Tarea registrada correctamente', task));
}

async function actualizar(req, res) {
  const task = await tareaService.updateTask(req.params.id, req.body);
  emitTaskEvent('tarea:actualizada', task);
  res.json(success('Tarea actualizada correctamente', task));
}

async function actualizarEstado(req, res) {
  const task = await tareaService.updateTaskState(req.params.id, req.body.estado);
  emitTaskEvent('tarea:estado_actualizado', task);
  res.json(success('Estado de la tarea actualizado correctamente', task));
}

async function asignar(req, res) {
  const task = await tareaService.assignTask(req.params.id, req.body.usuario_id);
  emitTaskEvent('tarea:asignada', task);
  res.json(success('Tarea asignada correctamente', task));
}

async function eliminar(req, res) {
  await tareaService.deleteTask(req.params.id);
  emitTaskEvent('tarea:eliminada', { id: Number(req.params.id) });
  res.status(204).send();
}

module.exports = { listar, obtener, crear, actualizar, actualizarEstado, asignar, eliminar };
