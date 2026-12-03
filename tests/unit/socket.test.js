const { emitTaskEvent, setIOForTests } = require('../../src/sockets/tarea.socket');

describe('Eventos Socket.IO de tareas', () => {
  test('emite el evento recibido a todos los clientes', () => {
    const io = { emit: jest.fn() };
    setIOForTests(io);
    const task = { id: 1, titulo: 'Evento' };
    emitTaskEvent('tarea:creada', task);
    expect(io.emit).toHaveBeenCalledWith('tarea:creada', task);
  });
});
