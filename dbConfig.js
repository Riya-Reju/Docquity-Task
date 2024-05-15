const pgp = require('pg-promise');
// const mysql = require('mysql');
// const { CypressMysql } = require('cypress-mysql');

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

const mysqlConfig = {
  host: 'YOUR_DB_HOST',
  user: 'YOUR_DB_USER',
  password: 'YOUR_DB_PASSWORD',
  database: 'YOUR_DB_NAME'
}
const connectionString = `postgres://${dbConfig.dbLogin}:${dbConfig.dbPassword}@${dbConfig.dbHost}:${dbConfig.dbPort}/${dbConfig.dbName}`;
const db = pgp()(connectionString);
// const mysqlConnection = mysql.createConnection(mysqlConfig)
module.exports = { db };
