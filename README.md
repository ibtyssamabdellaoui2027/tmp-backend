# Teacher Management Platform (TMP) - API REST v1

API REST developpee avec Node.js et Express pour la gestion des enseignants, des matieres et des messages.

## Structure du projet

- `src/config/` : Configuration du serveur et du port
- `src/data/` : Jeu de donnees initial
- `src/models/` : Modeles de donnees
- `src/routes/` : Endpoints REST (teachers, subjects, messages)
- `src/services/` : Logique metier et validation
- `src/utils/` : Middleware de journalisation (Logger)
- `src/app.js` : Initialisation d'Express

## Installation et demarrage

```bash
npm install
npm start
```

Le serveur demarre par defaut sur `http://localhost:3000`.

## Endpoints disponibles

- `GET /` et `GET /status` : Etat du serveur
- `GET /teachers`, `GET /teachers/:id`, `POST /teachers`, `PUT /teachers/:id`, `DELETE /teachers/:id` : CRUD enseignants
- `GET /subjects`, `POST /subjects` : Consultation et ajout de matieres
- `GET /messages`, `POST /messages` : Consultation et ajout de messages
