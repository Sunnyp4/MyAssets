import mysql from 'mysql2';

export const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: 'root',
  password: 'Rain@12345',
  database: 'testdb'
});
