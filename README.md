# Teacher Management Platform (TMP) - API REST & Prisma

Backend Node.js et Express exposant une API REST couplee a Prisma ORM pour la gestion persistante des enseignants, des matieres et des messages.

## Progression par seance

- **Seance 9 — Initialisation Node.js et npm** : Creation du projet `tmp-backend`, configuration des ES Modules (`type: module`), externalisation de la configuration (`src/config/`) et journal d'execution (`src/utils/Logger.js`).
- **Seance 10 — Serveur Express et routage** : Mise en place du serveur HTTP Express (`src/app.js`), definition des routes et structuration en couches.
- **Seance 11 — API REST TMP v1 et tests Postman** : Implementation du CRUD REST (`GET`, `POST`, `PUT`, `DELETE`) avec codes HTTP (`200`, `201`, `204`, `400`, `404`) et validation via Postman.
- **Seance 12 — Bases de donnees relationnelles et Prisma** : Installation et initialisation de Prisma, premier modele `Teacher`, migration initiale `init` et generation du client Prisma.
- **Seance 13/14 — Modelisation avancee, relations et migrations** : Enrichissement du schema avec `Subject` et `Message`, mise en place de la relation `1 -> N` (`Teacher` <-> `Subject`), contraintes `@unique` et verification via Prisma Studio.
- **Seance 15 — CRUD Prisma, Repository Pattern et IA agentique** : Implementation des repositories (`TeacherRepository`, `SubjectRepository`, `MessageRepository`), connexion complete a Prisma, garde-fous `.github/copilot-instructions.md` et skill `prisma-repository-pattern`.
- **Seance 16 — MongoDB et NoSQL** : base `tmp` et ses trois collections (`mongo/seed.mongodb.js`), comparaison SQL / NoSQL (`docs/sql-vs-nosql.md`).
- **Seance 17 — Mongoose** : modeles et repositories MongoDB. La variable `DB_PROVIDER` choisit la base (`prisma` ou `mongo`).
- **Seance 18 — CORS et authentification** : CORS limite au frontend, route `POST /auth/login`, configuration dans `.env`.
- **Seance 19 — JWT** : token de 15 minutes, middlewares `authenticate` et `authorize`, roles `ADMIN` et `USER`, validation avec express-validator.
- **Seance 20 — React** : frontend Vite dans `tmp-frontend/` (Header, Footer, Navigation, TeacherList, TeacherCard, Dashboard).

## Architecture du projet

```text
tmp-backend/
├── .github/
│   ├── copilot-instructions.md
│   └── skills/prisma-repository-pattern/SKILL.md
├── prisma/               # Schema Prisma (schema.prisma) et migrations
├── src/
│   ├── auth/             # Connexion et utilisateurs fictifs
│   ├── middlewares/      # Verification du token et des roles
│   ├── validators/       # Regles de validation
│   ├── config/           # Configuration serveur et singleton PrismaClient
│   ├── models/           # Modeles de donnees
│   ├── repositories/     # Acces base de donnees via Prisma
│   ├── routes/           # Endpoints REST (teachers, subjects, messages)
│   ├── services/         # Logique metier et validations
│   ├── utils/            # Middleware de journalisation (Logger)
│   └── app.js            # Point d'entree Express
├── tmp-frontend/         # Interface React (Vite)
└── package.json
```

## Installation et demarrage

```bash
npm install
cp .env.example .env   # puis changer JWT_SECRET
npx prisma generate
npx prisma migrate dev
npm start
```

La collection Postman est dans `postman/TMP-API.postman_collection.json`.

## Connexion

Les routes `/teachers`, `/subjects` et `/messages` demandent un token (`Authorization: Bearer <token>`).

| Email | Mot de passe | Role | Droits |
|---|---|---|---|
| admin@tmp.fr | secret | ADMIN | tout |
| user@tmp.fr | secret | USER | consultation |

Ces comptes sont fictifs et servent uniquement a l'apprentissage.

## Utiliser MongoDB

```bash
mongosh mongo/seed.mongodb.js
```

Puis mettre `DB_PROVIDER=mongo` dans `.env` et relancer `npm start`.

Le serveur demarre sur `http://localhost:3000`.

## Demarrer le frontend

```bash
cd tmp-frontend
npm install
npm run dev
```

Application disponible sur `http://localhost:5173`.
