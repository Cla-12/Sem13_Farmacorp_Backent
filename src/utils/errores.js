// Crea un error con código HTTP para que middlewares/error.js lo convierta en respuesta JSON
function crearError(status, mensaje) {
    const error = new Error(mensaje);
    error.status = status;
    return error;
}

module.exports = { crearError };
