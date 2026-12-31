# Regles d'architecture Backend

- Stack : Node.js (ES Modules), Express, Prisma ORM, SQLite / MySQL, et MongoDB avec Mongoose (`DB_PROVIDER=mongo`).
- Architecture en couches : Routes -> Services -> Repositories -> Prisma.
- Les routes gerent uniquement `req`, `res` et les codes HTTP (`200`, `201`, `204`, `400`, `404`, `500`).
- Les Repositories (`src/repositories/`) encapsulent tous les appels a `prisma.<model>`.
- Toujours importer le singleton `prisma` depuis `src/config/prisma.js` ; ne jamais instancier `new PrismaClient()` ailleurs.
- Authentification : middlewares `authenticate` (401) et `authorize(role)` (403) dans `src/middlewares/auth.js`.
- Aucun secret dans le code : toute la configuration passe par `.env` et `src/config/config.js`.
- Les erreurs passent par `sendError` dans `src/utils/httpErrors.js`.
- Gerer les erreurs Prisma connues (notamment `P2025` pour ressource introuvable -> `404` et `P2002` pour contrainte `@unique` -> `400`).
