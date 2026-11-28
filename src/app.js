const express = require('express');
const auth = require('./routes/auth.routes');
const productos = require('./routes/productos.routes');
const clientes = require('./routes/clientes.routes');
const manejarError = require('./middlewares/error');

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});
app.use(express.json());
app.get('/api/salud', (req, res) => {
    res.json({ mensaje: 'El backend de FarmaCorp funciona' });
});
app.use('/api/auth', auth);
app.use('/api/productos', productos);
app.use('/api/clientes', clientes);
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(manejarError);
module.exports = app;
