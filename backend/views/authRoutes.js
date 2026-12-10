const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const autenticar = require('../middlewares/auth');
const { apenasAdmin } = require('../middlewares/perfil');

router.post('/register', autenticar, apenasAdmin, authController.registrarOperador);
router.post('/login', authController.login);

module.exports = router;