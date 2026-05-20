# 09. Algoritmo de Peso y Afinidad Académica en Cypher

El motor de sugerencias del Panel calcula la compatibilidad ordenando los nodos mediante una puntuación jerárquica de afinidad:
1.  **Misma Carrera (Peso = 2):** Si el usuario candidato cursa la misma carrera que el usuario activo (`s.career == me.career`), se le asigna prioridad base alta.
2.  **Temas Compartidos (Peso = +1 por cada uno):** Se calcula la cantidad de intersecciones de aristas `[:INTERESADO_EN]` hacia los mismos nodos `Tema`.
3.  **Filtro de Estado:** El motor oculta automáticamente a todos los candidatos con quienes ya exista una relación `[:SOLICITUD]` activa o pendiente en el grafo.
