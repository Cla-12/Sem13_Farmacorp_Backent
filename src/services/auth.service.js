const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const repositorio = require('../repositories/usuarios.repository');
const { crearError } = require('../utils/errores');

// Se compara contra un hash falso cuando el correo no existe, para que tarde lo mismo
const HASH_FALSO = bcrypt.hashSync('no-existe', 10);

async function iniciarSesion(correo, contrasena) {
    if (!process.env.JWT_SECRET) throw crearError(503, 'Configura JWT_SECRET en las variables de entorno');
    const usuario = await repositorio.buscarPorCorreo(correo.trim().toLowerCase());
    const coincide = await bcrypt.compare(contrasena, usuario ? usuario.clave_hash : HASH_FALSO);
    if (!usuario || !coincide) throw crearError(401, 'Correo o contraseña incorrectos');

    const token = jwt.sign({ rol: usuario.rol }, process.env.JWT_SECRET, {
        subject: String(usuario.id),
        expiresIn: '2h',
    });
    return { token, usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol } };
}

module.exports = { iniciarSesion };
