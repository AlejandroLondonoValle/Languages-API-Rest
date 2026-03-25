import mysql from 'mysql2/promise';
import config from './../config.js';

const pool = mysql.createPool({
    host: config.host,
    user: config.user,
    password: config.password,
    database: config.db,
    port: config.port,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const getConnection = async () => {
    return await pool.getConnection();
};

export { getConnection };