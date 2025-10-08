const mysql = require('mysql2/promise');
const config = require('./config');

const pool = mysql.createPool({
  host: config.dbHost || 'localhost',
  user: config.dbUser || 'root',
  password: config.dbPassword || '',
  database: config.dbName || 'gremio.com',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
