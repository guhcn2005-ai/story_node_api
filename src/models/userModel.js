const getDatabase = require('../config/database');

const User = {
    // Buscar usuário por e-mail
    findByEmail: async (email) => {
        const db = await getDatabase();
        // Em SQLite usamos 'get' para retornar apenas a primeira linha encontrada
        return await db.get('SELECT * FROM users WHERE email = ?', [email]);
    },

    // Criar um novo usuário no banco
    create: async (username, email, hashedPassword) => {
        const db = await getDatabase();
        // 'run' é usado para operações que modificam dados (INSERT, UPDATE, DELETE)
        const result = await db.run(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );
        return result.lastID; // Retorna o ID gerado pelo AUTOINCREMENT
    }
};

module.exports = User;