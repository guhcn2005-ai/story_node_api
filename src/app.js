const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const getDatabase = require('./config/database');
require('dotenv').config();

const app = express();

// Middlewares globais do Express
app.use(cors());
app.use(express.json());

// Injeção das rotas
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;

getDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor StoryNodes (SQLite) rodando na porta ${PORT}`);
    });
}).catch(err => {
    console.error("Falha ao iniciar o banco de dados:", err);
});