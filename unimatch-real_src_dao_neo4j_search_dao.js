// DATA ACCESS OBJECT (DAO) - RADAR DE BÚSQUEDA Y PANEL DE AFINIDAD ACADÉMICA
const driver = require('../../config/neo4j_config');

class SearchDAO {
    async searchByTopic(clerkId, topic) {
        const session = driver.session();
        try {
            const result = await session.run(`
                MATCH (me:Usuario {id: $clerkId})
                MATCH (target:Usuario)-[:INTERESADO_EN]->(t:Tema)
                WHERE t.nombre CONTAINS toUpper(trim($topic)) 
                  AND target.id <> $clerkId
                  AND NOT (me)-[:SOLICITUD]-(target)
                RETURN DISTINCT target {.*} AS user
                LIMIT 12
            `, { clerkId, topic });
            return result.records.map(r => r.get('user'));
        } finally {
            await session.close();
        }
    }

    async getPanelData(clerkId) {
        const session = driver.session();
        try {
            const result = await session.run(`
                MATCH (me:Usuario {id: $clerkId})
                MATCH (s:Usuario)
                WHERE s.id <> $clerkId AND NOT (me)-[:SOLICITUD]-(s)
                
                OPTIONAL MATCH (me)-[:INTERESADO_EN]->(t:Tema)<-[:INTERESADO_EN]-(s)
                WITH me, s, count(t) as temasEnComun
                
                WITH s, temasEnComun, me,
                     (CASE WHEN toUpper(trim(s.career)) = toUpper(trim(me.career)) THEN 2 ELSE 0 END + temasEnComun) as pesoAfinidad
                WHERE pesoAfinidad > 0
                ORDER BY pesoAfinidad DESC
                WITH me, collect(DISTINCT s {.*})[0..6] as sugFinales
                
                OPTIONAL MATCH (remitente:Usuario)-[:SOLICITUD {status: 'pendiente'}]->(me)
                WITH sugFinales, collect(DISTINCT remitente {.*}) as req, me
                
                OPTIONAL MATCH (me)-[:SOLICITUD {status: 'aceptado'}]-(amigo:Usuario)
                RETURN sugFinales as sug, req, collect(DISTINCT amigo {.*}) as active
            `, { clerkId });
            return result.records[0];
        } finally {
            await session.close();
        }
    }
}

module.exports = new SearchDAO();
