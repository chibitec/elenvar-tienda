-- ELENVAR Database Schema
-- PostgreSQL 15

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. categorias
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT
);

-- 2. productos
CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
    imagen_url VARCHAR(255),
    categoria_id INTEGER NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
    talla VARCHAR(20),
    color VARCHAR(30)
);

-- 3. clientes
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    telefono VARCHAR(30),
    direccion TEXT
);

-- 4. pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE RESTRICT,
    fecha TIMESTAMP WITH TIME ZONE DEFAULT now(),
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('pendiente','enviado','entregado')) DEFAULT 'pendiente',
    total NUMERIC(12,2) NOT NULL CHECK (total >= 0)
);

-- 5. detalle_pedido
CREATE TABLE IF NOT EXISTS detalle_pedido (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    producto_id INTEGER NOT NULL REFERENCES productos(id) ON DELETE RESTRICT,
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario NUMERIC(10,2) NOT NULL CHECK (precio_unitario >= 0)
);

-- Índices de búsqueda frecuentes
CREATE INDEX IF NOT EXISTS idx_productos_categoria ON productos(categoria_id);
CREATE INDEX IF NOT EXISTS idx_detalle_pedido_pedido ON detalle_pedido(pedido_id);

-- Catálogo de demostración; puede ejecutarse más de una vez sin duplicar registros.
INSERT INTO categorias (nombre, descripcion) VALUES
    ('Camisas', 'Camisas versátiles de estilo contemporáneo.'),
    ('Camisetas', 'Básicos esenciales para todos los días.'),
    ('Pantalones', 'Siluetas cómodas y atemporales.'),
    ('Blazers', 'Capas formales de corte moderno.'),
    ('Suéteres', 'Prendas de punto para combinar por capas.')
ON CONFLICT (nombre) DO UPDATE SET descripcion = EXCLUDED.descripcion;

-- Repara la categoría dañada por codificación previa sin eliminar sus productos.
DO $$
DECLARE
    categoria_danada INTEGER;
    categoria_correcta INTEGER;
BEGIN
    SELECT id INTO categoria_danada
    FROM categorias
    WHERE nombre = 'Su' || chr(65533) || 'teres';

    SELECT id INTO categoria_correcta
    FROM categorias
    WHERE nombre = 'Suéteres';

    IF categoria_danada IS NOT NULL AND categoria_correcta IS NOT NULL THEN
        UPDATE productos
        SET categoria_id = categoria_correcta
        WHERE categoria_id = categoria_danada;

        DELETE FROM categorias
        WHERE id = categoria_danada;
    END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS idx_productos_nombre_categoria
    ON productos (LOWER(nombre), categoria_id);

INSERT INTO productos (nombre, descripcion, precio, imagen_url, categoria_id, talla, color)
SELECT seed.nombre, seed.descripcion, seed.precio, seed.imagen_url, categorias.id, seed.talla, seed.color
FROM (VALUES
    ('Camisa Lino', 'Camisa ligera de lino para uso diario.', 42.00, 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c', 'Camisas', 'M', 'Ivory'),
    ('Camisa Oxford', 'Camisa de algodón de corte clásico.', 48.00, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf', 'Camisas', 'M', 'Sand'),
    ('Camisa Cuello Mao', 'Diseño limpio con cuello mao.', 45.00, 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10', 'Camisas', 'M', 'Forest'),
    ('Camiseta Esencial', 'Camiseta suave de silueta recta.', 28.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab', 'Camisetas', 'M', 'Ivory'),
    ('Camiseta Moss', 'Básico versátil en tono musgo.', 30.00, 'https://images.unsplash.com/photo-1503341504253-dff4815485f1', 'Camisetas', 'M', 'Moss'),
    ('Camiseta Relaxed', 'Corte relajado para combinar en capas.', 32.00, 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b', 'Camisetas', 'M', 'Stone'),
    ('Pantalón Recto', 'Pantalón de corte recto y acabado sobrio.', 48.00, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a', 'Pantalones', 'M', 'Stone'),
    ('Pantalón Chino', 'Pantalón versátil para ocasiones cotidianas.', 45.00, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80', 'Pantalones', 'M', 'Sand'),
    ('Pantalón Sastre', 'Silueta sastre de líneas contemporáneas.', 52.00, 'https://images.unsplash.com/photo-1718862458358-2b1b421aa830?auto=format&fit=crop&w=900&q=80', 'Pantalones', 'M', 'Forest'),
    ('Blazer Estructurado', 'Blazer de estructura ligera y elegante.', 65.00, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea', 'Blazers', 'M', 'Forest'),
    ('Blazer Arena', 'Capa formal en tono arena neutro.', 62.00, 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0', 'Blazers', 'M', 'Sand'),
    ('Blazer Desestructurado', 'Sastrería relajada para uso versátil.', 68.00, 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc', 'Blazers', 'M', 'Stone'),
    ('Suéter Punto Fino', 'Punto ligero para vestir por capas.', 48.00, 'https://images.unsplash.com/photo-1576110598658-096ae24cdb97?auto=format&fit=crop&w=900&q=80', 'Suéteres', 'M', 'Ivory'),
    ('Suéter Cuello Alto', 'Cuello alto de acabado minimalista.', 55.00, 'https://images.unsplash.com/photo-1538037456167-9f000a8104a6?auto=format&fit=crop&w=900&q=80', 'Suéteres', 'M', 'Moss'),
    ('Suéter Textura', 'Tejido texturizado de tacto confortable.', 58.00, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', 'Suéteres', 'M', 'Stone')
) AS seed(nombre, descripcion, precio, imagen_url, categoria, talla, color)
JOIN categorias ON categorias.nombre = seed.categoria
ON CONFLICT (LOWER(nombre), categoria_id) DO NOTHING;
