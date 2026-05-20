// DATA ACCESS OBJECT (DAO) - GESTIÓN Y SINCRONIZACIÓN DE PERFILES DE USUARIO
const driver = require('../../config/neo4j_config');

class ProfileDAO {
    async syncProfile(clerkId, name, university, topics, career, bio) {
        const session = driver.session();
        try {
            return await session.run(`
                MERGE (u:Usuario {id: $clerkId})
                SET u.name = $name, u.university = trim($university), 
                    u.career = trim($career), u.bio = $bio
                WITH u
                OPTIONAL MATCH (u)-[r:INTERESADO_EN]->(:Tema) DELETE r
                WITH u
                UNWIND (CASE WHEN $topics = [] THEN [null] ELSE $topics END) AS temaNombre
                WITH u, temaNombre WHERE temaNombre IS NOT NULL
                MERGE (t:Tema {nombre: toUpper(trim(temaNombre))})
                MERGE (u)-[:INTERESADO_EN]->(t)
                RETURN u
            `, { clerkId, name, university, topics: topics || [], career, bio });
        } finally {
            await session.close();
        }
    }
}

module.exports = new ProfileDAO();
