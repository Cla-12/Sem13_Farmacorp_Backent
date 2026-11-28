const servicio = require('../services/auth.service');

async function iniciarSesion(req, res, next) {
    try {
        res.json(await servicio.iniciarSesion(req.body.correo, req.body.contrasena));
    } catch (error) {
        next(error);
    }
}

module.exports = { iniciarSesion };
