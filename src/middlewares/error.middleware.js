const { AppError } = require('../utils/errors');
const { failure } = require('../utils/response');

function notFoundMiddleware(req, res, next) {
  next(new AppError(`Ruta no encontrada: ${req.method} ${req.originalUrl}`, 404));
}

function errorMiddleware(error, req, res, next) {
  if (res.headersSent) return next(error);
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Error interno del servidor';
  let errors = error.errors || [];
  if (error.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    message = 'Ya existe un registro con los datos únicos enviados';
  }
  if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    statusCode = 400;
    message = 'La referencia enviada no existe';
  }
  if (statusCode >= 500) {
    console.error(error);
    message = 'Error interno del servidor';
    errors = [];
  }
  return res.status(statusCode).json(failure(message, errors));
}

module.exports = { notFoundMiddleware, errorMiddleware };
