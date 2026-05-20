// DATA ACCESS OBJECT (DAO) - CONTROL DE SOLICITUDES Y ENLACES CONFIRMADOS
const driver = require('../../config/neo4j_config');

class MatchDAO {
    async requestMatch(fromId, toId) {
        const session = driver.session();
        try {
            return await session.run(`
                MATCH (a:Usuario {id: $fromId}), (b:Usuario {id: $toId})
                MERGE (a)-[r:SOLICITUD {status: 'pendiente', desde: $fromId}]->(b)
                RETURN r
            `, { fromId, toId });
        } finally {
            await session.close();
        }
    }

    async acceptMatch(fromId, toId) {
        const session = driver.session();
        try {
            return await session.run(`
                MATCH (a:Usuario {id: $fromId})-[r:SOLICITUD]->(b:Usuario {id: $toId})
                SET r.status = 'aceptado'
                RETURN r
            `, { fromId, toId });
        } finally {
            await session.close();
        }
    }
}

module.exports = new MatchDAO();
