# Séance 16 - SQL et MongoDB

| SQL (Prisma) | MongoDB (Mongoose) |
|---|---|
| Table | Collection |
| Ligne | Document |
| Colonne | Champ |
| Clé primaire `id` (1, 2, 3...) | `_id` (ObjectId) |
| Clé étrangère vérifiée par la base | Référence vérifiée par notre code |
| Structure fixe, modifiée par migration | Structure souple |

**SQL** convient aux données très liées entre elles. **MongoDB** convient aux données dont la forme varie.
Dans TMP, une matière appartient à un enseignant : le modèle relationnel est donc bien adapté.
