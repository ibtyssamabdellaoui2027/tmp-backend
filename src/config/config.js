import "dotenv/config";

// Toute la configuration vient du fichier .env, avec des valeurs par défaut
export const config = {
  appName: process.env.APP_NAME ?? "TMP Backend API",
  version: process.env.APP_VERSION ?? "1.0.0",
  port: Number(process.env.PORT ?? 3000),
  environment: process.env.NODE_ENV ?? "development",
  frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: "15m",
};

if (!config.jwtSecret) {
  throw new Error("JWT_SECRET est absent : copiez .env.example dans .env et complétez-le.");
}
