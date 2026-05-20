// CONFIGURACIÓN MAESTRA DEL DRIVER DE NEO4J (PROTOCOL BOLT/NEO4J+S)
const neo4j = require('neo4j-driver');
require('dotenv').config();

const driver = neo4j.driver(
    process.env.NEO4J_URI,
    neo4j.auth.basic(process.env.NEO4J_USER, process.env.NEO4J_PASSWORD),
    { disableLosslessIntegers: true } // Evita desbordamientos en tipos numéricos JS
);

console.log("🌐 Driver de Neo4j inicializado correctamente para UniMatch.");

module.exports = driver;
