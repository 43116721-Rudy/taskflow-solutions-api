require('dotenv').config({ path: process.env.NODE_ENV === 'test' ? '.env.test' : '.env' });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');
const path = require('path');
const { query } = require('./config/database');
const swaggerSpec = require('./config/swagger');
const tareaRoutes = require('./routes/tarea.routes');
const usuarioRoutes = require('./routes/usuario.routes');
const asyncHandler = require('./utils/async-handler');
const { AppError } = require('./utils/errors');
const { success } = require('./utils/response');
const { notFoundMiddleware, errorMiddleware } = require('./middlewares/error.middleware');

const app = express();
const origins = (process.env.CORS_ORIGINS || 'http://localhost:3000,http://127.0.0.1:3000').split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(helmet());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || origins.includes(origin)) return callback(null, true);
  return callback(new AppError('Origen no permitido por la política CORS', 403));
} }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(morgan(process.env.NODE_ENV === 'test' ? 'tiny' : 'combined'));

app.get('/', (req, res) => res.json(success('Bienvenido a TaskFlow Solutions API', { version: '1.0.0', docs: '/api-docs', socketDemo: '/socket-demo.html' })));
app.get('/api/health', asyncHandler(async (req, res, next) => {
  try {
    await query('SELECT 1 AS ok');
    return res.json(success('Servicio disponible', { api: 'ok', database: 'ok', environment: process.env.NODE_ENV || 'development' }));
  } catch (error) {
    return next(new AppError('La base de datos no está disponible', 503));
  }
}));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/tareas', tareaRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.get('/socket-demo.html', (req, res) => res.sendFile(path.resolve(__dirname, '../public/socket-demo.html')));
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
