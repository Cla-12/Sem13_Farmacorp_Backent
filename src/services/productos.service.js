const repositorio = require('../repositories/productos.repository');

function listar(busqueda, categoria) {
    return repositorio.listar(busqueda.trim(), categoria);
}

module.exports = { listar };
