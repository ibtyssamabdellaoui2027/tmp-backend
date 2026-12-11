# Teacher Management Platform (TMP) - API REST v1

Backend Node.js et Express exposant une API REST pour la gestion des enseignants, des matieres et des messages.

## Progression par seance

- **Seance 9 — Initialisation Node.js et npm** : Creation du projet `tmp-backend`, configuration des ES Modules (`type: module`), externalisation de la configuration (`src/config/`) et mise en place du journal d'execution (`src/utils/Logger.js`).
- **Seance 10 — Serveur Express et routage** : Mise en place du serveur HTTP Express (`src/app.js`), definition des premieres routes et structuration en couches (`models/`, `services/`, `data/`).
- **Seance 11 — API REST TMP v1 et tests Postman** : Implementation complete du CRUD REST (`GET`, `POST`, `PUT`, `DELETE`) avec codes de reponse HTTP (`200`, `201`, `204`, `400`, `404`), validation des donnees, separation des routeurs (`teacherRoutes.js`, `subjectRoutes.js`, `messageRoutes.js`) et validation des endpoints via Postman.

## Structure du projet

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
npm start
```

Le serveur demarre sur `http://localhost:3000`.

## Endpoints disponibles

- `GET /` et `GET /status` : Verification de l'etat du serveur
- `GET /teachers`, `GET /teachers/:id`, `POST /teachers`, `PUT /teachers/:id`, `DELETE /teachers/:id` : Gestion complete des enseignants
- `GET /subjects`, `POST /subjects` : Consultation et ajout de matieres
- `GET /messages`, `POST /messages` : Consultation et ajout de messages
