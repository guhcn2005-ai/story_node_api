const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

let dbInstance = null;

async function getDatabase() {
    if (dbInstance) return dbInstance;

    // Abre ou cria o arquivo do banco de dados na raiz do projeto
    dbInstance = await open({
        filename: path.join(__dirname, '../../database.sqlite'),
        driver: sqlite3.Database
    });

    // Criação da tabela (Equivalente ao Migration)
    await dbInstance.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            role TEXT CHECK(role IN ('admin', 'client')) DEFAULT 'client',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

    return dbInstance;
}

module.exports = getDatabase;