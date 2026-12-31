import { users } from "./users.js";
import { httpError } from "../utils/httpErrors.js";

export function login(email, password) {
  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    throw httpError(400, "email et password sont obligatoires.");
  }
  const user = users.find((u) => u.email === email.trim() && u.password === password);
  if (!user) throw httpError(401, "Identifiants invalides");

  // On ne renvoie jamais le mot de passe
  return { id: user.id, email: user.email, role: user.role };
}
