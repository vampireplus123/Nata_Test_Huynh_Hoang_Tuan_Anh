const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '103.90.225.213',    // Replace with the IP address from Workbench
  user: 'remote_user',     // Usually 'root' or a custom user
  password: '123456789',
  database: 'forest_db',
  port: 3306             // Standard MySQL port
});

connection.connect(err => {
  if (err) throw err;
  console.log("Connected to remote MySQL server!");
});
// Export the connection so other modules can use `db.query(...)`
module.exports = connection;