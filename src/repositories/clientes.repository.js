const db = require('../config/db');

async function listar() {
    const resultado = await db.consultar(
        'SELECT id, nombre, correo, telefono, creado_en FROM public.farmacorp_clientes ORDER BY id'
    );
    return resultado.rows;
}

async function crear({ nombre, correo, telefono }) {
    const resultado = await db.consultar(
        `INSERT INTO public.farmacorp_clientes (nombre, correo, telefono)
         VALUES ($1, $2, $3)
         RETURNING id, nombre, correo, telefono, creado_en`,
        [nombre, correo, telefono]
    );
    return resultado.rows[0];
}

module.exports = { listar, crear };
