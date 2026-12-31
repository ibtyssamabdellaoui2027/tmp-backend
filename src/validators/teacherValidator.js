import { body } from "express-validator";
import { validate } from "./validate.js";

const text = (field, min, max) =>
  body(field)
    .isString().withMessage(`${field} est obligatoire`)
    .bail()
    .trim()
    .isLength({ min, max })
    .withMessage(`${field} doit contenir entre ${min} et ${max} caractères`);

// PUT : on vérifie seulement ce qui est envoyé
export const validateTeacherUpdate = [
  body("email").optional().trim().isEmail().withMessage("email invalide"),
  validate,
];

export const validateTeacher = [
  text("nom", 2, 100),
  text("prenom", 2, 100),
  body("email").trim().isEmail().withMessage("email invalide"),
  body("bureau")
    .optional({ values: "falsy" })
    .isLength({ max: 100 })
    .withMessage("bureau : 100 caractères maximum"),
  validate,
];
