const ESTADOS_USUARIO = ['activo', 'inactivo'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function error(campo, mensaje) { return { campo, mensaje }; }
function validateUserFields(body, { complete = false } = {}) {
  const errors = [];
  const has = (field) => Object.prototype.hasOwnProperty.call(body, field);
  if (complete || has('nombre')) {
    if (typeof body.nombre !== 'string' || body.nombre.trim().length === 0) errors.push(error('nombre', 'El nombre es obligatorio'));
    else if (body.nombre.trim().length > 100) errors.push(error('nombre', 'No debe superar los 100 caracteres'));
  }
  if (complete || has('correo')) {
    if (typeof body.correo !== 'string' || !EMAIL_REGEX.test(body.correo.trim())) errors.push(error('correo', 'Debe tener un formato de correo válido'));
    else if (body.correo.trim().length > 150) errors.push(error('correo', 'No debe superar los 150 caracteres'));
  }
  if (has('estado') && !ESTADOS_USUARIO.includes(body.estado)) errors.push(error('estado', 'Solo puede ser activo o inactivo'));
  if (complete && !has('estado')) errors.push(error('estado', 'El campo estado es obligatorio para una actualización completa'));
  return errors;
}
function validateUserCreate(body) { return validateUserFields(body); }
function validateUserUpdate(body) { return validateUserFields(body, { complete: true }); }
function validateUserState(body) { return ESTADOS_USUARIO.includes(body.estado) ? [] : [error('estado', 'Solo puede ser activo o inactivo')]; }
function validateIdParams(params) {
  const id = Number(params.id);
  return Number.isInteger(id) && id > 0 ? [] : [error('id', 'Debe ser un número entero positivo')];
}
module.exports = { ESTADOS_USUARIO, validateUserCreate, validateUserUpdate, validateUserState, validateIdParams };
