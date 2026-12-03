jest.mock('../../src/models/tarea.model');
jest.mock('../../src/models/usuario.model');

const tareaModel = require('../../src/models/tarea.model');
const usuarioModel = require('../../src/models/usuario.model');
const tareaService = require('../../src/services/tarea.service');

describe('Servicio de tareas', () => {
  beforeEach(() => jest.clearAllMocks());

  test('registra una tarea con usuario activo', async () => {
    usuarioModel.findById.mockResolvedValue({ id: 1, estado: 'activo' });
    tareaModel.create.mockResolvedValue({ id: 10, titulo: 'Nueva tarea' });
    const result = await tareaService.createTask({ titulo: ' Nueva tarea ', usuario_id: 1 });
    expect(tareaModel.create).toHaveBeenCalledWith(expect.objectContaining({ titulo: 'Nueva tarea', usuario_id: 1 }));
    expect(result.id).toBe(10);
  });

  test('rechaza asignación a usuario inexistente o inactivo', async () => {
    usuarioModel.findById.mockResolvedValueOnce(null);
    await expect(tareaService.ensureActiveUser(999)).rejects.toMatchObject({ statusCode: 404 });
    usuarioModel.findById.mockResolvedValueOnce({ id: 2, estado: 'inactivo' });
    await expect(tareaService.ensureActiveUser(2)).rejects.toMatchObject({ statusCode: 409 });
  });

  test('actualiza una tarea existente', async () => {
    tareaModel.findById.mockResolvedValue({ id: 1, titulo: 'Anterior' });
    tareaModel.update.mockResolvedValue({ id: 1, titulo: 'Actualizada' });
    const result = await tareaService.updateTask(1, { titulo: ' Actualizada ', prioridad: 'alta', estado: 'en_proceso', usuario_id: null });
    expect(tareaModel.update).toHaveBeenCalledWith(1, expect.objectContaining({ titulo: 'Actualizada' }));
    expect(result.titulo).toBe('Actualizada');
  });

  test('no actualiza una tarea inexistente', async () => {
    tareaModel.findById.mockResolvedValue(null);
    await expect(tareaService.updateTaskState(404, 'completado')).rejects.toMatchObject({ statusCode: 404 });
  });
});
