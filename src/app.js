const express = require('express');
const productos = require('./routes/productos.routes');
const manejarError = require('./middlewares/error');

const app = express();
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});
app.use(express.json());
app.get('/api/salud', (req, res) => {
    res.json({ mensaje: 'El backend de FarmaCorp funciona' });
});
app.use('/api/productos', productos);
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(manejarError);
module.exports = app;
