# Teacher Management Platform (TMP) - API REST & Prisma

Backend Node.js et Express exposant une API REST couplee a Prisma ORM pour la gestion des enseignants, des matieres et des messages.

## Progression par seance

- **Seance 9 — Initialisation Node.js et npm** : Creation du projet `tmp-backend`, configuration des ES Modules (`type: module`), externalisation de la configuration (`src/config/`) et journal d'execution (`src/utils/Logger.js`).
- **Seance 10 — Serveur Express et routage** : Mise en place du serveur HTTP Express (`src/app.js`), definition des routes et structuration en couches (`models/`, `services/`, `data/`).
- **Seance 11 — API REST TMP v1 et tests Postman** : Implementation complete du CRUD REST (`GET`, `POST`, `PUT`, `DELETE`) avec codes HTTP (`200`, `201`, `204`, `400`, `404`), validation des donnees, separation des routeurs et tests Postman.
- **Seance 12 — Bases de donnees relationnelles et Prisma** : Installation et initialisation de Prisma sur la branche `feature/prisma-init`, premier modele `Teacher`, migration initiale `init` et generation du client Prisma.
- **Seance 13/14 — Modelisation avancee, relations et migrations** : Enrichissement du schema avec `Subject` et `Message`, mise en place de la relation `1 -> N` (`Teacher` <-> `Subject` via `@relation`), contraintes `@unique` (`email`, `code`), horodatage automatique et migration `add-subject-description`.

## Structure du projet

- `prisma/` : Schema Prisma (`schema.prisma`) et historique des migrations
- `src/config/` : Configuration du serveur et du port
- `src/data/` : Jeu de donnees initial
- `src/models/` : Modeles de donnees
- `src/routes/` : Endpoints REST (`teachers`, `subjects`, `messages`)
- `src/services/` : Logique metier et validation
- `src/utils/` : Middleware de journalisation
- `src/app.js` : Point d'entree du serveur Express

## Installation et demarrage

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm start
```
