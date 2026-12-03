require('dotenv').config({ path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env' });
const http = require('http');
const app = require('./src/app');
const { initializeSocket } = require('./src/sockets/tarea.socket');
const { closePool } = require('./src/config/database');

const port = Number(process.env.PORT || 3000);
const server = http.createServer(app);
initializeSocket(server);

server.listen(port, () => {
  console.log(`TaskFlow Solutions API ejecutándose en http://localhost:${port}`);
  console.log(`Swagger UI disponible en http://localhost:${port}/api-docs`);
});

async function shutdown(signal) {
  console.log(`\n${signal}: cerrando servidor...`);
  server.close(async () => {
    await closePool();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

module.exports = server;
