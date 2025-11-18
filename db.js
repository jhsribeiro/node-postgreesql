async function connect() {
    
    const { Pool } = require('pg');
    const pool = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
    });
    console.log('BD conectado com sucesso');
    return pool;
}

connect();

// funções de manipulações do banco de dados
async function selecionarAlunos() {
    const pool = await connect();
    const result = await pool.query('SELECT * FROM alunos');
    return result.rows;
}

async function selecionarAlunoPorRA(ra) {
    const pool = await connect();
    const result = await pool.query('SELECT * FROM alunos WHERE ra = $1', [ra]);
    return result.rows;
}

module.exports = {
    connect,
    selecionarAlunos
};