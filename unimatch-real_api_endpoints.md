# Especificación de Endpoints del Servidor REST (Express)

Contratos de comunicación expuestos por el Backend e integrados en el Frontend:

### 1. Sincronización
* `POST /api/profile/sync` -> Ejecuta `ProfileDAO.syncProfile` utilizando el payload del cuerpo.

### 2. Exploración y Radar
* `GET /api/matches/search?clerkId=ID&topic=TEXT` -> Consume `SearchDAO.searchByTopic`.

### 3. Panel de Matches
* `GET /api/matches/panel/:clerkId` -> Consume `SearchDAO.getPanelData` devolviendo un objeto JSON mapeado con `suggestions`, `requests` y `active`.
