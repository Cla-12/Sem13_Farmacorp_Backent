// Valida el JSON de POST y PUT /api/productos y deja los datos limpios en req.datos
function validarProductoCuerpo(req, res, next) {
    const b = req.body ?? {};
    const nombre = typeof b.nombre === 'string' ? b.nombre.trim() : '';
    const imagen = b.imagen === undefined ? 'sin-imagen.png' : b.imagen;
    const disponible = b.disponible === undefined ? true : b.disponible;
    const error =
        nombre.length < 3 || nombre.length > 100 ? 'El nombre debe tener entre 3 y 100 caracteres'
        : typeof imagen !== 'string' || !imagen.trim() || imagen.length > 200 ? 'La imagen debe ser un texto de hasta 200 caracteres'
        : !Number.isInteger(b.tabletas) || b.tabletas < 1 ? 'tabletas debe ser un entero mayor que 0'
        : !['libre', 'receta'].includes(b.categoria) ? 'La categoría debe ser libre o receta'
        : typeof disponible !== 'boolean' ? 'disponible debe ser true o false'
        : typeof b.precio !== 'number' || !Number.isFinite(b.precio) || b.precio < 0 || b.precio > 99999 ? 'El precio debe ser un número entre 0 y 99999'
        : null;
    if (error) return res.status(400).json({ error });
    req.datos = { nombre, imagen: imagen.trim(), tabletas: b.tabletas, categoria: b.categoria, disponible, precio: Math.round(b.precio * 100) / 100 };
    next();
}

module.exports = validarProductoCuerpo;
