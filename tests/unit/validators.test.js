const tareaValidator = require('../../src/validators/tarea.validator');
const usuarioValidator = require('../../src/validators/usuario.validator');

describe('Validadores de tareas', () => {
  test('acepta una tarea válida', () => {
    expect(tareaValidator.validateTaskCreate({ titulo: 'Implementar API', prioridad: 'alta', estado: 'pendiente', usuario_id: 1 })).toEqual([]);
  });

  test('rechaza título ausente o demasiado corto', () => {
    expect(tareaValidator.validateTaskCreate({ prioridad: 'media' })).toEqual(expect.arrayContaining([expect.objectContaining({ campo: 'titulo' })]));
    expect(tareaValidator.validateTaskCreate({ titulo: 'ab' })).toEqual(expect.arrayContaining([expect.objectContaining({ campo: 'titulo' })]));
  });

  test('rechaza prioridad y estado inválidos', () => {
    const errors = tareaValidator.validateTaskCreate({ titulo: 'Tarea válida', prioridad: 'urgente', estado: 'nuevo' });
    expect(errors).toEqual(expect.arrayContaining([expect.objectContaining({ campo: 'prioridad' }), expect.objectContaining({ campo: 'estado' })]));
  });

  test('valida identificadores y paginación', () => {
    expect(tareaValidator.validateIdParams({ id: '0' })).toHaveLength(1);
    expect(tareaValidator.validateTaskQuery({ page: '0', limit: '101', usuario_id: 'x' })).toHaveLength(3);
  });
});

describe('Validadores de usuarios', () => {
  test('acepta usuario válido', () => {
    expect(usuarioValidator.validateUserCreate({ nombre: 'Ana', correo: 'ana@example.com' })).toEqual([]);
  });

  test('rechaza correo inválido y estado inválido', () => {
    const errors = usuarioValidator.validateUserCreate({ nombre: '', correo: 'correo-no-valido', estado: 'bloqueado' });
    expect(errors).toEqual(expect.arrayContaining([expect.objectContaining({ campo: 'nombre' }), expect.objectContaining({ campo: 'correo' }), expect.objectContaining({ campo: 'estado' })]));
  });
});
