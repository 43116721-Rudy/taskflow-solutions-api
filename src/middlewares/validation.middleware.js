const { AppError } = require('../utils/errors');

function createValidatorMiddleware(validator, source) {
  return (req, res, next) => {
    const errors = validator(req[source] || {});
    if (errors.length > 0) return next(new AppError('Error de validación', 400, errors));
    return next();
  };
}

module.exports = {
  validateBody: (validator) => createValidatorMiddleware(validator, 'body'),
  validateQuery: (validator) => createValidatorMiddleware(validator, 'query'),
  validateParams: (validator) => createValidatorMiddleware(validator, 'params')
};
