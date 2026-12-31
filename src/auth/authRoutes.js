import { Router } from "express";
import { login } from "./authService.js";
import { authenticate, authorize } from "../middlewares/auth.js";
import { validateLogin } from "../validators/authValidator.js";
import { sendError } from "../utils/httpErrors.js";

const router = Router();

router.post("/login", validateLogin, (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    const token = login(email, password);
    res.status(200).json({ message: "Connexion autorisée", token });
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

// Utilisateur connecté
router.get("/profile", authenticate, (req, res) => {
  const { id, email, role } = req.user;
  res.status(200).json({ id, email, role });
});

// Exemples de routes réservées à un rôle
router.get("/admin", authenticate, authorize("ADMIN"), (req, res) => {
  res.status(200).json({ message: "Espace administrateur" });
});

router.get("/user", authenticate, authorize("USER", "ADMIN"), (req, res) => {
  res.status(200).json({ message: "Espace utilisateur" });
});

export default router;
