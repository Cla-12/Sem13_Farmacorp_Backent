BEGIN;

CREATE TABLE IF NOT EXISTS public.farmacorp_catalogo (
    id integer PRIMARY KEY,
    nombre text NOT NULL,
    imagen text NOT NULL,
    tabletas integer NOT NULL CHECK (tabletas > 0),
    categoria text NOT NULL CHECK (categoria IN ('libre', 'receta')),
    disponible boolean NOT NULL,
    precio numeric(10, 2) NOT NULL CHECK (precio >= 0)
);

INSERT INTO public.farmacorp_catalogo
    (id, nombre, imagen, tabletas, categoria, disponible, precio)
VALUES
    (1, 'Panadol Forte 500 mg', 'panadol.png', 20, 'libre', true, 4.20),
    (2, 'Ibuprofeno 400 mg', 'Ibuprofeno.png', 10, 'libre', true, 3.50),
    (3, 'Amoxicilina 500 mg', 'amoxicilina.png', 10, 'receta', true, 15.20),
    (4, 'Losartán Potásico 50 mg', 'LosartanPotasico.jpg', 30, 'receta', false, 12.00)
ON CONFLICT (id) DO NOTHING;

COMMIT;
