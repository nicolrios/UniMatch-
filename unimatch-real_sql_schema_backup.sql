-- NOTA: UniMatch utiliza una arquitectura NoSQL No-Relacional basada en Grafos (Neo4j).
-- Este archivo se adjunta como respaldo conceptual para la migración de datos identitarios.

-- Estructura equivalente si se migraran los Nodos a Tablas:
CREATE TABLE IF NOT EXISTS USUARIO_RESPALDO (
    id_clerk VARCHAR(100) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    university VARCHAR(150),
    career VARCHAR(150),
    bio TEXT
);
