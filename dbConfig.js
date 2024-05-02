const pgp = require('pg-promise');

const dbConfig = {
  dbHost: 'psql.dev.docquity.com',
  dbLogin: 'hirak',
  dbPassword: 'hirak@32478',
  dbName: 'maximon_th',
  dbPort: 5432,
  // dbHost: process.env.DB_HOST,
  // dbLogin: process.env.DB_LOGIN,
  // dbPassword: process.env.DB_PASSWORD,
  // dbName: process.env.DB_NAME,
  // dbPort: process.env.DB_PORT,
};

const connectionString = `postgres://${dbConfig.dbLogin}:${dbConfig.dbPassword}@${dbConfig.dbHost}:${dbConfig.dbPort}/${dbConfig.dbName}`;
const db = pgp()(connectionString);

module.exports = { db };
