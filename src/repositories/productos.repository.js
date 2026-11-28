const db = require('../config/db');

async function listar(busqueda, categoria) {
    const resultado = await db.consultar(
        `SELECT id, nombre, imagen, tabletas, categoria, disponible,
                precio::double precision AS precio
           FROM public.farmacorp_catalogo
          WHERE ($1 = '' OR strpos(lower(nombre), lower($1)) > 0)
            AND ($2 = '' OR categoria = $2)
          ORDER BY id`,
        [busqueda, categoria]
    );
    return resultado.rows;
}

module.exports = { listar };
