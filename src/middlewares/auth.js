import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

// 401 : on ne sait pas qui vous êtes
export function authenticate(req, res, next) {
  const [type, token] = (req.headers.authorization ?? "").split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ error: "Token absent" });
  }
  try {
    req.user = jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ error: "Token invalide ou expiré" });
  }
  next();
}

// 403 : on sait qui vous êtes, mais vous n'avez pas le droit
export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Accès interdit" });
    }
    next();
  };
}
