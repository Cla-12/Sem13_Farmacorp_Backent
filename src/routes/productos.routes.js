const { Router } = require('express');
const controlador = require('../controllers/productos.controller');
const validarProductos = require('../middlewares/validar-productos');

const router = Router();
router.get('/', validarProductos, controlador.listar);

module.exports = router;
