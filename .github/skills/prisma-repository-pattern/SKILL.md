---
name: prisma-repository-pattern
description: Implemente ou audite des repositories Prisma et des endpoints Express selon l'architecture en couches du projet TMP.
---

# Skill : Prisma & Repository Pattern

## Procedure
1. Verifier que le client Prisma est importe depuis `src/config/prisma.js`.
2. Encapsuler les operations CRUD (`findMany`, `findUnique`, `create`, `update`, `delete`) dans `src/repositories/`.
3. Garder la validation et les regles metier dans `src/services/` ou la couche applicative.
4. Retourner des statuts HTTP explicites (`200`, `201`, `204`, `400`, `404`, `500`) et verifier la generation du client Prisma.
