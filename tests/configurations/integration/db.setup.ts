import { inject } from 'vitest';

// The service reads its DB connection from these variables (config/custom-environment-variables.json).
const db = inject('db');
process.env.DB_HOST = db.host;
process.env.DB_PORT = String(db.port);
process.env.DB_USER = db.username;
process.env.DB_PASSWORD = db.password;
process.env.DB_NAME = db.database;
process.env.DB_SSL_ENABLE = 'false';
