const { Server } = require('socket.io');

let ioInstance = null;

function allowedOrigins() {
  return (process.env.CORS_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000').split(',').map((origin) => origin.trim()).filter(Boolean);
}

function initializeSocket(server) {
  ioInstance = new Server(server, {
    cors: { origin: allowedOrigins(), methods: ['GET', 'POST'] }
  });
  ioInstance.on('connection', (socket) => {
    socket.emit('conexion:establecida', { message: 'Conexión Socket.IO establecida' });
  });
  return ioInstance;
}

function emitTaskEvent(eventName, task) {
  if (ioInstance) ioInstance.emit(eventName, task);
}

function getIO() { return ioInstance; }
function setIOForTests(io) { ioInstance = io; }

module.exports = { initializeSocket, emitTaskEvent, getIO, setIOForTests };
