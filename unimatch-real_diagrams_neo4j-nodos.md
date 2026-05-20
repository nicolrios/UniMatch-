# Diagrama Topológico del Grafo UniMatch

A continuación se representa visualmente el esquema de nodos, atributos y etiquetas que gobiernan la persistencia en Neo4j Aura:

```text
    (:Usuario {id, name, university, career, bio})
          │
          ├───[:INTERESADO_EN]───> (:Tema {nombre})
          │
          └───[:SOLICITUD {status, desde}]───> (:Usuario)
```

### Relaciones del Grafo:
* `(Usuario)-[:INTERESADO_EN]->(Tema)`: Conecta los perfiles estudiantiles independientes con las materias/conceptos del conocimiento normalizados en mayúsculas.
* `(Usuario)-[:SOLICITUD {status: 'pendiente'|'aceptado'}]->(Usuario)`: Modela el flujo de emparejamiento interactivo. La dirección de la flecha denota el emisor original (`desde`), y la propiedad `status` abre las compuertas lógicas de mensajería al mutar a `'aceptado'`.
