# Teacher Management Platform (TMP) - API REST & Prisma

Backend Node.js et Express exposant une API REST couplee a Prisma ORM pour la gestion persistante des enseignants, des matieres et des messages.

## Progression par seance

- **Seance 9 — Initialisation Node.js et npm** : Creation du projet `tmp-backend`, configuration des ES Modules (`type: module`), externalisation de la configuration (`src/config/`) et journal d'execution (`src/utils/Logger.js`).
- **Seance 10 — Serveur Express et routage** : Mise en place du serveur HTTP Express (`src/app.js`), definition des routes et structuration en couches.
- **Seance 11 — API REST TMP v1 et tests Postman** : Implementation du CRUD REST (`GET`, `POST`, `PUT`, `DELETE`) avec codes HTTP (`200`, `201`, `204`, `400`, `404`) et validation via Postman.
- **Seance 12 — Bases de donnees relationnelles et Prisma** : Installation et initialisation de Prisma, premier modele `Teacher`, migration initiale `init` et generation du client Prisma.
- **Seance 13/14 — Modelisation avancee, relations et migrations** : Enrichissement du schema avec `Subject` et `Message`, mise en place de la relation `1 -> N` (`Teacher` <-> `Subject`), contraintes `@unique` et verification via Prisma Studio.
- **Seance 15 — CRUD Prisma, Repository Pattern et IA agentique** : Implementation des repositories (`TeacherRepository`, `SubjectRepository`, `MessageRepository`), connexion complete a Prisma, garde-fous `.github/copilot-instructions.md` et skill `prisma-repository-pattern`.

## Architecture du projet

```text
tmp-backend/
├── .github/
│   ├── copilot-instructions.md
│   └── skills/prisma-repository-pattern/SKILL.md
├── prisma/               # Schema Prisma (schema.prisma) et migrations
├── src/
│   ├── config/           # Configuration serveur et singleton PrismaClient
│   ├── models/           # Modeles de donnees
│   ├── repositories/     # Acces base de donnees via Prisma
│   ├── routes/           # Endpoints REST (teachers, subjects, messages)
│   ├── services/         # Logique metier et validations
│   ├── utils/            # Middleware de journalisation (Logger)
│   └── app.js            # Point d'entree Express
└── package.json
```

## Installation et demarrage

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm start
```

La collection Postman est dans `postman/TMP-API.postman_collection.json`.

Le serveur demarre sur `http://localhost:3000`.
