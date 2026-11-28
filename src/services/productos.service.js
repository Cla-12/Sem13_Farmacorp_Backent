const repositorio = require('../repositories/productos.repository');
const { crearError } = require('../utils/errores');

function listar(busqueda, categoria) {
    return repositorio.listar(busqueda.trim(), categoria);
}

async function obtener(id) {
    const producto = await repositorio.obtener(id);
    if (!producto) throw crearError(404, 'Producto no encontrado');
    return producto;
}

const crear = (datos) => repositorio.crear(datos);

async function actualizar(id, datos) {
    const producto = await repositorio.actualizar(id, datos);
    if (!producto) throw crearError(404, 'Producto no encontrado');
    return producto;
}

async function eliminar(id) {
    const borrado = await repositorio.eliminar(id);
    if (!borrado) throw crearError(404, 'Producto no encontrado');
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
