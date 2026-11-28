// Valida el JSON de POST /api/clientes y deja los datos limpios en req.datos
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^\+?[0-9 ]{6,15}$/;

function validarCliente(req, res, next) {
    const b = req.body ?? {};
    const nombre = typeof b.nombre === 'string' ? b.nombre.trim() : '';
    const correo = typeof b.correo === 'string' ? b.correo.trim().toLowerCase() : '';
    const telefono = b.telefono === undefined || b.telefono === null || b.telefono === '' ? null : b.telefono;
    const error =
        nombre.length < 3 || nombre.length > 100 ? 'El nombre debe tener entre 3 y 100 caracteres'
        : !correo ? 'El correo es obligatorio'
        : correo.length > 120 || !CORREO.test(correo) ? 'El correo no tiene un formato válido'
        : telefono !== null && (typeof telefono !== 'string' || !TELEFONO.test(telefono)) ? 'El teléfono debe tener entre 6 y 15 dígitos'
        : null;
    if (error) return res.status(400).json({ error });
    req.datos = { nombre, correo, telefono };
    next();
}

module.exports = validarCliente;
