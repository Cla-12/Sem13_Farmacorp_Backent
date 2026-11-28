function validarLogin(req, res, next) {
    const { correo, contrasena } = req.body ?? {};
    if (typeof correo !== 'string' || typeof contrasena !== 'string' || !correo.trim() || !contrasena) {
        return res.status(400).json({ error: 'Envía correo y contrasena' });
    }
    if (correo.length > 120 || contrasena.length > 200) {
        return res.status(400).json({ error: 'Correo o contrasena demasiado largos' });
    }
    next();
}

module.exports = validarLogin;
