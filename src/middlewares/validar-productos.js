function validarProductos(req, res, next) {
    const { q = '', categoria = '' } = req.query;
    if (typeof q !== 'string' || q.length > 100) {
        return res.status(400).json({ error: 'q debe ser un texto de hasta 100 caracteres' });
    }
    if (!['', 'libre', 'receta'].includes(categoria)) {
        return res.status(400).json({ error: 'La categoría debe ser libre o receta' });
    }
    next();
}

module.exports = validarProductos;
