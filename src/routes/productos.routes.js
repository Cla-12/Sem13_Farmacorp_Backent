const { Router } = require('express');
const controlador = require('../controllers/productos.controller');
const validarProductos = require('../middlewares/validar-productos');
const validarId = require('../middlewares/validar-id');
const validarProductoCuerpo = require('../middlewares/validar-producto-cuerpo');
const { autenticar, permitirRoles } = require('../middlewares/autenticar');

const router = Router();
const gestion = [autenticar, permitirRoles('administrador', 'empleado')];

// Públicas
router.get('/', validarProductos, controlador.listar);
router.get('/:id', validarId, controlador.obtener);

// Solo administrador y empleado (token válido + rol permitido)
router.post('/', ...gestion, validarProductoCuerpo, controlador.crear);
router.put('/:id', ...gestion, validarId, validarProductoCuerpo, controlador.actualizar);
router.delete('/:id', ...gestion, validarId, controlador.eliminar);

module.exports = router;
