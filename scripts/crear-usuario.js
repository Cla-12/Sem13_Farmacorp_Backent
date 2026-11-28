// Crea (o actualiza) un usuario con la contraseña cifrada con bcrypt.
// Uso:  node scripts/crear-usuario.js "Nombre" correo@ejemplo.com clave administrador
require('dotenv').config({ quiet: true });
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');

const [nombre, correo, clave, rol] = process.argv.slice(2);
const ROLES = ['administrador', 'empleado', 'cajero', 'cliente'];

async function main() {
    if (!nombre || !correo || !clave || !ROLES.includes(rol)) {
        console.log('Uso: node scripts/crear-usuario.js "Nombre" correo clave rol');
        console.log('Roles válidos:', ROLES.join(', '));
        process.exit(1);
    }
    const hash = await bcrypt.hash(clave, 10);
    await db.consultar(
        `INSERT INTO public.farmacorp_usuarios (nombre, correo, clave_hash, rol)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (correo) DO UPDATE SET nombre = EXCLUDED.nombre, clave_hash = EXCLUDED.clave_hash, rol = EXCLUDED.rol`,
        [nombre, correo.trim().toLowerCase(), hash, rol]
    );
    console.log(`Usuario ${correo} guardado con rol ${rol}`);
    process.exit(0);
}

main().catch((error) => {
    console.error('No se pudo crear el usuario:', error.message);
    process.exit(1);
});
