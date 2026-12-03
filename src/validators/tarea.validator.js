const PRIORIDADES = ['baja', 'media', 'alta'];
const ESTADOS_TAREA = ['pendiente', 'en_proceso', 'completado'];

function error(campo, mensaje) { return { campo, mensaje }; }
function isPositiveInteger(value) { return Number.isInteger(value) && value > 0; }
function validateIdParams(params) {
  const id = Number(params.id);
  return isPositiveInteger(id) ? [] : [error('id', 'Debe ser un número entero positivo')];
}

function validateTaskFields(body, { complete = false } = {}) {
  const errors = [];
  const has = (field) => Object.prototype.hasOwnProperty.call(body, field);
  if (complete || has('titulo')) {
    if (typeof body.titulo !== 'string' || body.titulo.trim().length === 0) errors.push(error('titulo', 'El título es obligatorio'));
    else if (body.titulo.trim().length < 3 || body.titulo.trim().length > 150) errors.push(error('titulo', 'Debe tener entre 3 y 150 caracteres'));
  }
  if (has('descripcion') && body.descripcion !== null && typeof body.descripcion !== 'string') errors.push(error('descripcion', 'Debe ser texto o null'));
  if (complete || has('prioridad')) {
    if (!PRIORIDADES.includes(body.prioridad)) errors.push(error('prioridad', 'Solo puede ser baja, media o alta'));
  }
  if (complete || has('estado')) {
    if (!ESTADOS_TAREA.includes(body.estado)) errors.push(error('estado', 'Solo puede ser pendiente, en_proceso o completado'));
  }
  if (complete || has('usuario_id')) {
    if (body.usuario_id !== null && !isPositiveInteger(body.usuario_id)) errors.push(error('usuario_id', 'Debe ser null o un entero positivo'));
  }
  return errors;
}
function validateTaskCreate(body) { return validateTaskFields(body); }
function validateTaskUpdate(body) {
  const errors = [];
  ['titulo', 'prioridad', 'estado', 'usuario_id'].forEach((field) => {
    if (!Object.prototype.hasOwnProperty.call(body, field)) errors.push(error(field, 'El campo es obligatorio para una actualización completa'));
  });
  return errors.concat(validateTaskFields(body, { complete: true }));
}
function validateTaskState(body) {
  return ESTADOS_TAREA.includes(body.estado) ? [] : [error('estado', 'Solo puede ser pendiente, en_proceso o completado')];
}
function validateTaskAssignment(body) {
  if (!Object.prototype.hasOwnProperty.call(body, 'usuario_id')) return [error('usuario_id', 'El campo usuario_id es obligatorio')];
  return body.usuario_id === null || isPositiveInteger(body.usuario_id) ? [] : [error('usuario_id', 'Debe ser null o un entero positivo')];
}
function validateTaskQuery(query) {
  const errors = [];
  if (query.estado !== undefined && !ESTADOS_TAREA.includes(query.estado)) errors.push(error('estado', 'Estado de consulta inválido'));
  if (query.prioridad !== undefined && !PRIORIDADES.includes(query.prioridad)) errors.push(error('prioridad', 'Prioridad de consulta inválida'));
  if (query.usuario_id !== undefined && !isPositiveInteger(Number(query.usuario_id))) errors.push(error('usuario_id', 'Debe ser un entero positivo'));
  if (query.page !== undefined && (!/^\d+$/.test(query.page) || Number(query.page) < 1)) errors.push(error('page', 'Debe ser un entero mayor o igual a 1'));
  if (query.limit !== undefined && (!/^\d+$/.test(query.limit) || Number(query.limit) < 1 || Number(query.limit) > 100)) errors.push(error('limit', 'Debe estar entre 1 y 100'));
  if (query.buscar !== undefined && (typeof query.buscar !== 'string' || query.buscar.trim().length > 150)) errors.push(error('buscar', 'Debe ser texto de hasta 150 caracteres'));
  return errors;
}

module.exports = { PRIORIDADES, ESTADOS_TAREA, validateIdParams, validateTaskCreate, validateTaskUpdate, validateTaskState, validateTaskAssignment, validateTaskQuery, isPositiveInteger };
