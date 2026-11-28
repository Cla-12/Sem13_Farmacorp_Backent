-- Tablas para el login y los clientes (ejecutar en el editor SQL de Neon)
BEGIN;

CREATE TABLE IF NOT EXISTS public.farmacorp_usuarios (
    id serial PRIMARY KEY,
    nombre text NOT NULL,
    correo text NOT NULL UNIQUE,
    clave_hash text NOT NULL,
    rol text NOT NULL CHECK (rol IN ('administrador', 'empleado', 'cajero', 'cliente'))
);

CREATE TABLE IF NOT EXISTS public.farmacorp_clientes (
    id serial PRIMARY KEY,
    nombre text NOT NULL,
    correo text NOT NULL UNIQUE,
    telefono text,
    creado_en timestamptz NOT NULL DEFAULT now()
);

COMMIT;
