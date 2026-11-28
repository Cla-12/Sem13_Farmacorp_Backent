const servicio = require('../services/productos.service');

async function listar(req, res, next) {
    try {
        const productos = await servicio.listar(req.query.q ?? '', req.query.categoria ?? '');
        res.json({ productos });
    } catch (error) {
        next(error);
    }
}

async function obtener(req, res, next) {
    try {
        res.json({ producto: await servicio.obtener(req.id) });
    } catch (error) {
        next(error);
    }
}

async function crear(req, res, next) {
    try {
        res.status(201).json({ producto: await servicio.crear(req.datos) });
    } catch (error) {
        next(error);
    }
}

async function actualizar(req, res, next) {
    try {
        res.json({ producto: await servicio.actualizar(req.id, req.datos) });
    } catch (error) {
        next(error);
    }
}

async function eliminar(req, res, next) {
    try {
        await servicio.eliminar(req.id);
        res.json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        next(error);
    }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
