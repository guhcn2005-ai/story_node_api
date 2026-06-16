// GARANTA QUE ESTÁ EXATAMENTE ASSIM:
const express = require('express');
const router = express.Router(); // <-- Usa o roteador do Express!

const authController = require('../controller/authController');

// Rotas
router.post('/register', authController.register);
router.post('/login', authController.login);

// Exportação crucial
module.exports = router;