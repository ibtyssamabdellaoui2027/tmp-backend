import { body } from "express-validator";
import { validate } from "./validate.js";

export const validateLogin = [
  body("email").isEmail().withMessage("email invalide"),
  body("password").isString().withMessage("password est obligatoire").bail().notEmpty().withMessage("password est obligatoire"),
  validate,
];
