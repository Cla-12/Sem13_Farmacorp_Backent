const { Router } = require('express');
const controlador = require('../controllers/clientes.controller');
const validarCliente = require('../middlewares/validar-cliente');
const { autenticar, permitirRoles } = require('../middlewares/autenticar');

const router = Router();
router.use(autenticar, permitirRoles('administrador', 'empleado'));
router.get('/', controlador.listar);
router.post('/', validarCliente, controlador.crear);

module.exports = router;
