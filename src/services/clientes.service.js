const repositorio = require('../repositories/clientes.repository');

const listar = () => repositorio.listar();
const crear = (datos) => repositorio.crear(datos);

module.exports = { listar, crear };
