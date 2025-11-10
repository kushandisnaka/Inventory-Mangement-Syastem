// db.js
const mysql = require('mysql');

let db;

function createConnection() {
  const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'mysql_db',    // Using container name from docker-compose
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'inventory',
    port: process.env.DB_PORT || 3306
  });

  connection.connect((err) => {
    if (err) {
      console.error('Database connection failed:', err.message);
      // Try to reconnect after 5 seconds
      setTimeout(createConnection, 5000);
      return;
    }
    console.log('Connected to MySQL database!');
  });

  connection.on('error', (err) => {
    console.error('Database error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST' || 
        err.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR') {
      console.log('Database connection was lost. Reconnecting...');
      createConnection();
    } else {
      throw err;
    }
  });

  db = connection;
}

// Initial connection
createConnection();

// Wrapper function to handle query retries
function query(sql, params) {
  return new Promise((resolve, reject) => {
    if (!db || db._protocol._ended) {
      createConnection();
    }
    
    db.query(sql, params, (error, results) => {
      if (error) {
        if (error.code === 'PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR' ||
            error.code === 'PROTOCOL_CONNECTION_LOST') {
          createConnection();
          // Retry the query after reconnection
          setTimeout(() => {
            query(sql, params).then(resolve).catch(reject);
          }, 1000);
          return;
        }
        reject(error);
        return;
      }
      resolve(results);
    });
  });
}

module.exports = { query };
