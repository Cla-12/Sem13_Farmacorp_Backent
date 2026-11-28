const { Router } = require('express');
const controlador = require('../controllers/auth.controller');
const validarLogin = require('../middlewares/validar-login');

const router = Router();
router.post('/login', validarLogin, controlador.iniciarSesion);

module.exports = router;
