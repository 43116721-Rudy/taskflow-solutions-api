const express = require('express');
const controller = require('../controllers/usuario.controller');
const asyncHandler = require('../utils/async-handler');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation.middleware');
const userValidator = require('../validators/usuario.validator');
const taskValidator = require('../validators/tarea.validator');

const router = express.Router();
router.get('/', asyncHandler(controller.listar));
router.get('/:id/tareas', validateParams(userValidator.validateIdParams), validateQuery(taskValidator.validateTaskQuery), asyncHandler(controller.listarTareas));
router.get('/:id', validateParams(userValidator.validateIdParams), asyncHandler(controller.obtener));
router.post('/', validateBody(userValidator.validateUserCreate), asyncHandler(controller.crear));
router.put('/:id', validateParams(userValidator.validateIdParams), validateBody(userValidator.validateUserUpdate), asyncHandler(controller.actualizar));
router.patch('/:id/estado', validateParams(userValidator.validateIdParams), validateBody(userValidator.validateUserState), asyncHandler(controller.actualizarEstado));

module.exports = router;
