const mysql = require('mysql2/promise');

function getDatabaseName() {
  const databaseName = process.env.DB_NAME || (process.env.NODE_ENV === 'test' ? 'taskflow_test' : 'taskflow_db');
  if (process.env.NODE_ENV === 'test' && !databaseName.toLowerCase().includes('test')) {
    throw new Error('Por seguridad, las pruebas solo pueden ejecutarse sobre una base cuyo nombre incluya "test".');
  }
  return databaseName;
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: getDatabaseName(),
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT || 10),
  queueLimit: 0,
  charset: 'utf8mb4'
});

async function query(sql, parameters = []) {
  const [rows] = await pool.execute(sql, parameters);
  return rows;
}

async function closePool() {
  await pool.end();
}

module.exports = { pool, query, closePool, getDatabaseName };
