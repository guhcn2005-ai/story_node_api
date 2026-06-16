const jwt = require('jsonwebtoken');

const authMiddleware = {
    // Verifica se o usuário está logado (Qualquer role)
    verifyToken: (req, res, next) => {
        const authHeader = req.headers['authorization'];
        
        // O token geralmente vem no formato: "Bearer <TOKEN>"
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            return res.status(403).json({ error: "Acesso negado. Token não fornecido." });
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded; // Salva os dados do usuário (id, role) na requisição
            next(); // Passa para o próximo passo (Controller)
        } catch (err) {
            return res.status(401).json({ error: "Token inválido ou expirado." });
        }
    },

    // Verifica se o usuário é um administrador
    isAdmin: (req, res, next) => {
        // Para rodar este, o verifyToken deve ser chamado antes para preencher o req.user
        if (req.user && req.user.role === 'admin') {
            next();
        } else {
            return res.status(403).json({ error: "Acesso restrito apenas para administradores." });
        }
    }
};

module.exports = authMiddleware;