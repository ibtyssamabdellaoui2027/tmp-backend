import { body } from "express-validator";
import { validate } from "./validate.js";

export const validateMessage = [
  body("title").isString().withMessage("title est obligatoire").bail().trim().notEmpty().withMessage("title est obligatoire"),
  body("content").isString().withMessage("content est obligatoire").bail().trim().notEmpty().withMessage("content est obligatoire"),
  validate,
];
