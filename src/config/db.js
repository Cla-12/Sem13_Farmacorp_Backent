const { Pool } = require('pg');

let pool;
function consultar(sql, valores) {
    if (!process.env.DATABASE_URL) {
        const error = new Error('Configura DATABASE_URL en el archivo .env');
        error.status = 503;
        throw error;
    }
    pool ??= new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.DB_SSL === "true" ? true : undefined,
        connectionTimeoutMillis: 5000,
    });
    return pool.query(sql, valores);
}

module.exports = { consultar };
