const db = require('../config/db');

const COLUMNAS = 'id, nombre, imagen, tabletas, categoria, disponible, precio::double precision AS precio';

async function listar(busqueda, categoria) {
    const resultado = await db.consultar(
        `SELECT ${COLUMNAS}
           FROM public.farmacorp_catalogo
          WHERE ($1 = '' OR strpos(lower(nombre), lower($1)) > 0)
            AND ($2 = '' OR categoria = $2)
          ORDER BY id`,
        [busqueda, categoria]
    );
    return resultado.rows;
}

async function obtener(id) {
    const resultado = await db.consultar(
        `SELECT ${COLUMNAS} FROM public.farmacorp_catalogo WHERE id = $1`,
        [id]
    );
    return resultado.rows[0];
}

// La tabla no tiene autoincremento: el nuevo id es el mayor existente + 1
async function crear(d) {
    const resultado = await db.consultar(
        `INSERT INTO public.farmacorp_catalogo (id, nombre, imagen, tabletas, categoria, disponible, precio)
         SELECT COALESCE(MAX(id), 0) + 1, $1::text, $2::text, $3::integer, $4::text, $5::boolean, $6::numeric
           FROM public.farmacorp_catalogo
         RETURNING ${COLUMNAS}`,
        [d.nombre, d.imagen, d.tabletas, d.categoria, d.disponible, d.precio]
    );
    return resultado.rows[0];
}

async function actualizar(id, d) {
    const resultado = await db.consultar(
        `UPDATE public.farmacorp_catalogo
            SET nombre = $2, imagen = $3, tabletas = $4, categoria = $5, disponible = $6, precio = $7
          WHERE id = $1
          RETURNING ${COLUMNAS}`,
        [id, d.nombre, d.imagen, d.tabletas, d.categoria, d.disponible, d.precio]
    );
    return resultado.rows[0];
}

async function eliminar(id) {
    const resultado = await db.consultar(
        'DELETE FROM public.farmacorp_catalogo WHERE id = $1 RETURNING id',
        [id]
    );
    return resultado.rows[0];
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
