const express = require('express');
const controller = require('../controllers/tarea.controller');
const asyncHandler = require('../utils/async-handler');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation.middleware');
const validator = require('../validators/tarea.validator');

const router = express.Router();
router.get('/', validateQuery(validator.validateTaskQuery), asyncHandler(controller.listar));
router.get('/:id', validateParams(validator.validateIdParams), asyncHandler(controller.obtener));
router.post('/', validateBody(validator.validateTaskCreate), asyncHandler(controller.crear));
router.put('/:id', validateParams(validator.validateIdParams), validateBody(validator.validateTaskUpdate), asyncHandler(controller.actualizar));
router.patch('/:id/estado', validateParams(validator.validateIdParams), validateBody(validator.validateTaskState), asyncHandler(controller.actualizarEstado));
router.patch('/:id/asignar', validateParams(validator.validateIdParams), validateBody(validator.validateTaskAssignment), asyncHandler(controller.asignar));
router.delete('/:id', validateParams(validator.validateIdParams), asyncHandler(controller.eliminar));

module.exports = router;
