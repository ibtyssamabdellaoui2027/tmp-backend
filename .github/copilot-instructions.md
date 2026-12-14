# Regles d'architecture Backend

- Stack : Node.js (ES Modules), Express, Prisma ORM, SQLite / MySQL.
- Architecture en couches : Routes -> Services -> Repositories -> Prisma.
- Les routes gerent uniquement `req`, `res` et les codes HTTP (`200`, `201`, `204`, `400`, `404`, `500`).
- Les Repositories (`src/repositories/`) encapsulent tous les appels a `prisma.<model>`.
- Toujours importer le singleton `prisma` depuis `src/config/prisma.js` ; ne jamais instancier `new PrismaClient()` ailleurs.
- Gerer les erreurs Prisma connues (notamment `P2025` pour ressource introuvable -> `404` et `P2002` pour contrainte `@unique` -> `400`).
