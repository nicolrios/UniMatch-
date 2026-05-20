# 08. Reglas de Negocio Operativas del Grafo

* **BR-01 (Exclusión de Auto-Match):** Ningún usuario registrado puede visualizarse a sí mismo dentro del panel de sugerencias ni auto-emitirse una solicitud de emparejamiento. Las consultas Cypher deben filtrar explícitamente `target.id <> $clerkId`.
* **BR-02 (Normalización de Intereses):** Para evitar fallos semánticos por diferencias de tipeo (ej: "programación" vs "PROGRAMACION"), todos los nodos del label `Tema` se almacenan forzosamente con la función `toUpper(trim(nombre))`.
* **BR-03 (Independencia Institucional):** El emparejamiento no restringe la búsqueda a miembros de la misma universidad. El motor cruza usuarios de universidades diferentes evaluando la coincidencia de carrera y la coincidencia de tópicos de interés comunes.
