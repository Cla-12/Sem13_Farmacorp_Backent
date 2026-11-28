const servicio = require('../services/productos.service');

async function listar(req, res, next) {
    try {
        const productos = await servicio.listar(req.query.q ?? '', req.query.categoria ?? '');
        res.json({ productos });
    } catch (error) {
        next(error);
    }
}

module.exports = { listar };
