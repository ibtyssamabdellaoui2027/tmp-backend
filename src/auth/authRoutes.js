import { Router } from "express";
import { login } from "./authService.js";
import { sendError } from "../utils/httpErrors.js";

const router = Router();

router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    const user = login(email, password);
    res.status(200).json({ message: "Connexion autorisée", user });
  } catch (error) {
    sendError(res, error);
  }
});

router.get("/status", (req, res) => {
  res.status(200).json({ status: "Service d'authentification disponible" });
});

router.post("/logout", (req, res) => {
  res.status(200).json({ message: "Déconnexion réussie" });
});

export default router;
