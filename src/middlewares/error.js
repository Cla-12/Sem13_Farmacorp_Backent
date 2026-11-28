function manejarError(error, req, res, next) {
    if (res.headersSent) return next(error);
    if (error.status === 503) return res.status(503).json({ error: error.message });
    if (error.code === '42P01') {
        return res.status(503).json({ error: 'Falta preparar la tabla del catálogo en Neon' });
    }
    console.error('Error de la API:', error.code || error.name);
    res.status(500).json({ error: 'No se pudo consultar el catálogo' });
}

module.exports = manejarError;
