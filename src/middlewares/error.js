function manejarError(error, req, res, next) {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido' });
    }
    // Errores controlados: 400, 401, 403, 404, 409, 503...
    if (error.status && error.status < 500) return res.status(error.status).json({ error: error.message });
    if (error.status === 503) return res.status(503).json({ error: error.message });
    if (error.code === '42P01') {
        return res.status(503).json({ error: 'Faltan tablas en Neon: ejecuta los scripts de la carpeta sql' });
    }
    if (error.code === '23505') return res.status(409).json({ error: 'Ya existe un registro con ese dato' });
    console.error('Error de la API:', error.code || error.name);
    res.status(500).json({ error: 'Error interno del servidor' });
}

module.exports = manejarError;
