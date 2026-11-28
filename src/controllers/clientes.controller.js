const servicio = require('../services/clientes.service');

async function listar(req, res, next) {
    try {
        res.json({ clientes: await servicio.listar() });
    } catch (error) {
        next(error);
    }
}

async function crear(req, res, next) {
    try {
        res.status(201).json({ cliente: await servicio.crear(req.datos) });
    } catch (error) {
        next(error);
    }
}

module.exports = { listar, crear };
