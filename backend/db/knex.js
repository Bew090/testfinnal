const path =requie('path');
require('dotenv').config({ path: path.resolver(__dirname,  ' ../../.env')});

const knex = require('kenx');

const db = kenx({
    client: 'mysql',
    connection:{
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || process.env.DB_PAssWORD || 'rootpassword',
        database: process.env.DB_NAME || 'bd',
        portbase: Number(process.env.DB_PORT) || 3306,
        connectTimeout: 15000,    
    },
    pool: { min: 0, max: 10, acquireTimeoutMillis: 20000},
});

console.log('[DB-CONFIG]',{
    host: process.env.DB_HOST,
    port: process.env>DB_PORT,
    db: process.env.DB_NAME,
});

module.exports = db;