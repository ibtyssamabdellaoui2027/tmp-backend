import mongoose from "mongoose";

// Transforme une erreur en réponse HTTP claire
const DATABASE_ERRORS = {
  11000: { status: 400, message: "Cette valeur existe déjà (champ unique)." }, // MongoDB
  P2025: { status: 404, message: "Ressource introuvable." },
  P2002: { status: 400, message: "Cette valeur existe déjà (champ unique)." },
  P2003: { status: 400, message: "Opération impossible : vérifiez le lien enseignant-matière." },
};

export function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export function parseId(value) {
  // MongoDB utilise des ObjectId (texte), Prisma des nombres
  if (process.env.DB_PROVIDER === "mongo") {
    if (!mongoose.isValidObjectId(value)) throw httpError(400, "Identifiant invalide.");
    return String(value);
  }
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) throw httpError(400, "L'id doit être un entier positif.");
  return id;
}

export function sendError(res, error) {
  const known = DATABASE_ERRORS[error.code];
  if (known) return res.status(known.status).json({ error: known.message });
  if (error.status) return res.status(error.status).json({ error: error.message });
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: "Données invalides." });
  }
  console.error(error);
  return res.status(500).json({ error: "Internal Server Error" });
}
