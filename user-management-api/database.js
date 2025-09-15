const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbpath = path.resolve(__dirname, 'users.db');

const dbConnection = new sqlite3.Database(dbpath, (err) => {
  if (err) {
    console.error('Database Not Connected:', err.message);
  } else {
    console.log('Database Sqlite is Connected:', dbpath);
  }
});
const createTable = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  company TEXT,
  street TEXT,
  city TEXT,
  zipcode TEXT,
  lat TEXT,
  lng TEXT
);
`;

dbConnection.run(createTable, (err) => {
  if (err) {
    console.error('Failed to create users table:', err.message);
  } else {
    console.log('Users table created or already exists');
  }
});

module.exports = dbConnection;