# FarmaCorp Backend · Semanas 13, 14 y 15

API individual en Node.js y Express para consultar el catálogo de FarmaSalud Perú en PostgreSQL (Neon).

## Ejecutar en Windows

1. Abre esta carpeta en VS Code y ejecuta `npm ci`. Si tienes otro servidor FarmaCorp en el puerto 3001, detenlo con Ctrl + C en su terminal.
2. Ejecuta `Copy-Item .env.example .env` en PowerShell. Coloca en `DATABASE_URL` la cadena de conexión de tu base Neon, incluyendo sus parámetros de conexión. Guarda ese archivo localmente.
3. En el editor SQL de la base del grupo, ejecuta `sql/catalogo.sql` con un rol que pueda crear la tabla. Este script prepara la tabla del catálogo e inserta los cuatro medicamentos del proyecto. Si tu rol solo tiene permiso de lectura, el responsable de la base puede aplicar el script.
4. Ejecuta `npm start` y abre http://127.0.0.1:3001/api/productos?q=panadol . Debe aparecer Panadol en el arreglo JSON `productos`.

## Rutas

| Ruta | Respuesta |
| --- | --- |
| `GET /api/salud` | Confirma que Express responde. Funciona antes de configurar Neon. |
| `GET /api/productos` | Lista el catálogo en JSON. |
| `GET /api/productos?q=panadol&categoria=libre` | Filtra por nombre y categoría. Ambos filtros son opcionales. |
| `GET /api/productos/:id` | Detalle de un producto. 404 si no existe, 400 si el id no es válido. |
| `POST /api/auth/login` | Recibe `correo` y `contrasena`. 200 con `token`, 401 si son incorrectos, 400 si faltan. |
| `POST /api/productos` | Crea un producto. Requiere token de administrador o empleado (401 sin token, 403 con otro rol). |
| `PUT /api/productos/:id` | Actualiza un producto. Mismos permisos. |
| `DELETE /api/productos/:id` | Elimina un producto. Mismos permisos. |
| `GET /api/clientes` | Lista clientes. Requiere token de administrador o empleado. |
| `POST /api/clientes` | Crea un cliente (`nombre`, `correo`, `telefono` opcional). 400 con datos inválidos, 409 si el correo ya existe. |

Las rutas protegidas reciben el token en el encabezado `Authorization: Bearer <token>`.

## Preparar el login y los clientes (semana 15)

1. En el editor SQL de Neon ejecuta `sql/seguridad.sql`. Crea las tablas `farmacorp_usuarios` y `farmacorp_clientes`.
2. Agrega en tu `.env` una línea `JWT_SECRET=` con una frase larga y propia. Es la clave que firma los tokens; no se sube a GitHub.
3. Crea los usuarios de prueba. La contraseña se guarda cifrada con bcrypt:
   `node scripts/crear-usuario.js "Tu Nombre" admin@correo.com TuClave administrador`
   `node scripts/crear-usuario.js "Cliente Prueba" cliente@correo.com OtraClave cliente`
4. En Render agrega la variable `JWT_SECRET` (junto a `DATABASE_URL` y `DB_SSL`) y vuelve a desplegar.

## Recorrido para la demostración

`src/routes/productos.routes.js` recibe la petición. El middleware valida los filtros.
`src/controllers/productos.controller.js` llama al servicio y devuelve el JSON.
`src/services/productos.service.js` limpia los espacios de la búsqueda y llama al repositorio.
`src/repositories/productos.repository.js` envía la consulta SQL a `src/config/db.js`, que conecta con Neon usando `DATABASE_URL`.
El valor de búsqueda y la categoría llegan a PostgreSQL por separado como parámetros `$1` y `$2`.

Muestra la tabla del catálogo en Neon, el resultado JSON y los archivos `.gitignore` y `.env.example` en GitHub. Mantén `.env` fuera del repositorio y de la grabación.

## Render y Vercel

En Render crea un servicio Web con el repositorio del backend. Deja Root Directory vacío, usa `npm install` como Build Command y `npm run start` como Start Command. Define `DATABASE_URL` en Render con la cadena de Neon con `sslmode=require` y define `DB_SSL=true`. Render asigna `PORT`. Comprueba `/api/salud` y `/api/productos` en la URL pública.

En el frontend, define `VITE_API_URL` con la URL pública de Render terminada en `/api` y vuelve a desplegar. La integración incluida consulta el catálogo. El acceso y los pedidos siguen en modo demostración salvo que configures `VITE_MODO_DEMO=false` y proporciones una API que implemente esos endpoints.
