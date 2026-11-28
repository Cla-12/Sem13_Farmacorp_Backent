const jwt = require('jsonwebtoken');
const { crearError } = require('../utils/errores');

// 401: no hay token o no sirve. Deja el usuario en req.usuario si todo está bien
function autenticar(req, res, next) {
    const [tipo, token] = (req.headers.authorization || '').split(' ');
    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ error: 'Falta el token. Inicia sesión primero' });
    }
    if (!process.env.JWT_SECRET) return next(crearError(503, 'Configura JWT_SECRET en las variables de entorno'));
    try {
        const datos = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = { id: Number(datos.sub), rol: datos.rol };
        next();
    } catch {
        res.status(401).json({ error: 'Token inválido o vencido' });
    }
}

// 403: el token es válido, pero el rol no tiene permiso
const permitirRoles = (...roles) => (req, res, next) => {
    if (!roles.includes(req.usuario?.rol)) {
        return res.status(403).json({ error: 'Tu rol no tiene permiso para esta acción' });
    }
    next();
};

module.exports = { autenticar, permitirRoles };
