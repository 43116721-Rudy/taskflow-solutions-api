const fs = require('fs');
const path = require('path');
const http = require('http');
const mysql = require('mysql2/promise');
const request = require('supertest');
const { io: ioClient } = require('socket.io-client');
const app = require('../../src/app');
const { pool, closePool } = require('../../src/config/database');
const { initializeSocket } = require('../../src/sockets/tarea.socket');

let httpServer;
let baseUrl;

async function prepareTestDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true
  });
  const script = fs.readFileSync(path.resolve(__dirname, '../../database/taskflow_test.sql'), 'utf8');
  await connection.query(script);
  await connection.end();
}

beforeAll(async () => {
  await prepareTestDatabase();
  httpServer = http.createServer(app);
  initializeSocket(httpServer);
  await new Promise((resolve) => httpServer.listen(0, resolve));
  baseUrl = `http://127.0.0.1:${httpServer.address().port}`;
});

afterAll(async () => {
  await new Promise((resolve) => httpServer.close(resolve));
  await closePool();
});

describe('API de usuarios y tareas', () => {
  test('lista tareas y filtra por estado, prioridad, usuario y combinación', async () => {
    const list = await request(app).get('/api/tareas');
    expect(list.status).toBe(200);
    expect(list.body.data.length).toBeGreaterThan(0);
    const byState = await request(app).get('/api/tareas?estado=pendiente');
    expect(byState.status).toBe(200);
    expect(byState.body.data.every((task) => task.estado === 'pendiente')).toBe(true);
    const byPriority = await request(app).get('/api/tareas?prioridad=alta');
    expect(byPriority.body.data.every((task) => task.prioridad === 'alta')).toBe(true);
    const byUser = await request(app).get('/api/tareas?usuario_id=1');
    expect(byUser.body.data.every((task) => task.usuario_id === 1)).toBe(true);
    const combined = await request(app).get('/api/tareas?estado=pendiente&prioridad=alta');
    expect(combined.body.data.every((task) => task.estado === 'pendiente' && task.prioridad === 'alta')).toBe(true);
  });

  test('valida creación de tarea', async () => {
    expect((await request(app).post('/api/tareas').send({ prioridad: 'media' })).status).toBe(400);
    expect((await request(app).post('/api/tareas').send({ titulo: 'Prioridad inválida', prioridad: 'urgente' })).status).toBe(400);
  });

  test('crea, consulta, actualiza, asigna, cambia estado y elimina una tarea', async () => {
    const created = await request(app).post('/api/tareas').send({ titulo: 'Tarea de integración', descripcion: 'Prueba completa', prioridad: 'media', usuario_id: 1 });
    expect(created.status).toBe(201);
    const id = created.body.data.id;
    expect((await request(app).get(`/api/tareas/${id}`)).status).toBe(200);
    const updated = await request(app).put(`/api/tareas/${id}`).send({ titulo: 'Tarea actualizada', descripcion: 'Actualizada', prioridad: 'alta', estado: 'en_proceso', usuario_id: 3 });
    expect(updated.status).toBe(200);
    expect((await request(app).patch(`/api/tareas/${id}/estado`).send({ estado: 'completado' })).status).toBe(200);
    expect((await request(app).patch(`/api/tareas/${id}/asignar`).send({ usuario_id: 1 })).status).toBe(200);
    expect((await request(app).delete(`/api/tareas/${id}`)).status).toBe(204);
    expect((await request(app).get(`/api/tareas/${id}`)).status).toBe(404);
    expect((await request(app).delete('/api/tareas/99999')).status).toBe(404);
  });

  test('maneja usuarios inexistentes, inactivos y correos duplicados', async () => {
    expect((await request(app).post('/api/tareas').send({ titulo: 'Usuario inexistente', usuario_id: 99999 })).status).toBe(404);
    expect((await request(app).post('/api/tareas').send({ titulo: 'Usuario inactivo', usuario_id: 2 })).status).toBe(409);
    expect((await request(app).post('/api/usuarios').send({ nombre: 'Duplicado', correo: 'activo@test.local' })).status).toBe(409);
  });

  test('consulta usuario, tareas asignadas y paginación', async () => {
    expect((await request(app).get('/api/usuarios/1')).status).toBe(200);
    const tasks = await request(app).get('/api/usuarios/1/tareas?page=1&limit=2');
    expect(tasks.status).toBe(200);
    expect(tasks.body.data.every((task) => task.usuario_id === 1)).toBe(true);
    expect(tasks.body.pagination.limit).toBe(2);
  });

  test('emite tarea:creada luego de persistir la tarea', async () => {
    const client = ioClient(baseUrl, { transports: ['websocket'], reconnection: false });
    await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('connect_error', reject); });
    const eventReceived = new Promise((resolve) => client.once('tarea:creada', resolve));
    const created = await request(app).post('/api/tareas').send({ titulo: 'Tarea con evento', usuario_id: 1 });
    expect(created.status).toBe(201);
    const event = await eventReceived;
    expect(event.id).toBe(created.body.data.id);
    client.close();
  });
});
