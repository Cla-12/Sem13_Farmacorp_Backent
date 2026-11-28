function validarId(req, res, next) {
    if (!/^[1-9][0-9]{0,8}$/.test(req.params.id)) {
        return res.status(400).json({ error: 'El id debe ser un número entero positivo' });
    }
    req.id = Number(req.params.id);
    next();
}

module.exports = validarId;
