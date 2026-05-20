# UniMatch — Plataforma de Vinculación Académica por Grafos
### Repositorio de Persistencia y Estructura del Sistema Real (Clerk + Next.js + Express + Neo4j Aura)

Este repositorio contiene las especificaciones técnicas completas, los modelos relacionales de grafos, las configuraciones del backend y la capa de abstracción DAO (**Data Access Object**) adaptada estrictamente a la infraestructura real de **UniMatch**.

El sistema utiliza un ecosistema híbrido centrado en la **Teoría de Grafos (Neo4j)** para calcular afinidades, cruzar carreras y emparejar estudiantes basándose en sus intereses cognitivos, eliminando barreras institucionales (universidades independientes).

---

## 📂 Arquitectura del Repositorio

```text
unimatch-real/
├── README.md
├── docs/
│   ├── 01-caso-de-estudio.md
│   ├── 05-modelo-poliglota.md
│   ├── 08-reglas-negocio.md
│   └── 09-algoritmo-matching.md
├── diagrams/
│   ├── neo4j-nodos.md
│   └── arquitectura-general.md
├── sql/
│   └── schema_backup.sql
├── src/
│   ├── config/
│   │   ├── neo4j_config.js
│   │   └── express_app.js
│   └── dao/
│       └── neo4j/
│           ├── profile_dao.js
│           ├── match_dao.js
│           └── search_dao.js
└── api/
    └── endpoints.md
```
