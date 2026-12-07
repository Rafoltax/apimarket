// src/db.js
import { createPool } from 'mysql2/promise';
import { DB_HOST, DB_DATABASE, DB_USER, DB_PASSWORD, DB_PORT } from './config.js';

export const pool = createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  port: DB_PORT,
  database: DB_DATABASE,
  decimalNumbers: true, // DECIMAL llega como number y no como string
});
