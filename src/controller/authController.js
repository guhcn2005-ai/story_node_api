const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authController = {
    // ================= REGISTER =================
    register: async (req, res) => {
        try {
            const { username, email, password } = req.body;

            if (!username || !email || !password || password.length < 8) {
                return res.status(400).json({ error: "Dados inválidos ou senha muito curta." });
            }

            const userExists = await User.findByEmail(email);
            if (userExists) {
                return res.status(400).json({ error: "Este e-mail já está em uso." });
            }

            // [BRCRYPT] Criptografando a senha digitada pelo usuário antes de salvar no SQLite
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            await User.create(username, email, hashedPassword);

            return res.status(201).json({
                success: true,
                role: "client" 
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro interno ao processar o cadastro." });
        }
    },

    // ================= LOGIN =================
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ error: "Por favor, preencha email e senha." });
            }

            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(401).json({ error: "E-mail ou senha incorretos." });
            }

            // [BCRYPT] Compara a senha digitada com o Hash seguro salvo no banco
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ error: "E-mail ou senha incorretos." });
            }

            // [JWT] Se a senha bateu, assina o token com o ID e Role do usuário
            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' } // Token expira em 24h
            );

            // Resposta exata que seu front-end espera ler em "data.token" e "data.role"
            return res.status(200).json({
                success: true,
                token,
                role: user.role
            });

        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: "Erro interno ao processar o login." });
        }
    }
};

module.exports = authController;