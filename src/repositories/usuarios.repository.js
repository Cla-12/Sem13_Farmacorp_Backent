const db = require('../config/db');

async function buscarPorCorreo(correo) {
    const resultado = await db.consultar(
        'SELECT id, nombre, correo, clave_hash, rol FROM public.farmacorp_usuarios WHERE correo = $1',
        [correo]
    );
    return resultado.rows[0];
}

module.exports = { buscarPorCorreo };
