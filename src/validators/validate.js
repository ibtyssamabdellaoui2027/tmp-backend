import { validationResult } from "express-validator";

// À placer après les règles : bloque la requête si une règle n'est pas respectée
export function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  res.status(400).json({
    error: "Données invalides",
    details: errors.array().map(({ path, msg }) => ({ champ: path, message: msg })),
  });
}
