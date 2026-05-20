# 05. Modelo de Persistencia: Neo4j Aura DB

La arquitectura de datos de UniMatch delega la inteligencia de recomendación a un motor orientado a grafos nativo (**Neo4j**). 

### Justificación del Grafo
Las bases de datos relacionales tradicionales fallan al intentar computar recomendaciones de afinidad multiescala a tiempo real debido a la costosa sobrecarga de operaciones de unión cruzada (`JOIN`). Neo4j, al implementar **Index-Free Adjacency** (Adyacencia libre de índices), permite realizar travesías de relaciones en microsegundos. Esto asegura que la barra de búsqueda y el panel de "Matches Pendientes" calculen compatibilidades al instante analizando las aristas y propiedades del grafo.
