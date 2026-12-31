import express from "express";
import cors from "cors";
import { config } from "./config/config.js";
import { connectMongo } from "./config/database.js";
import { useMongo } from "./repositories/index.js";
import { Logger } from "./utils/Logger.js";
import { authenticate } from "./middlewares/auth.js";
import authRoutes from "./auth/authRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import subjectRoutes from "./routes/subjectRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();

// Seul le frontend React peut lire nos réponses depuis un navigateur
app.use(cors({ origin: config.frontendUrl }));
app.use(express.json());
app.use(Logger.requestMiddleware);

app.get("/", (req, res) => res.status(200).json({ message: "Bienvenue sur TMP API v1" }));
app.get("/status", (req, res) => res.status(200).json({ status: "UP" }));

app.use("/auth", authRoutes);
app.use("/teachers", authenticate, teacherRoutes);
app.use("/subjects", authenticate, subjectRoutes);
app.use("/messages", authenticate, messageRoutes);

if (useMongo) await connectMongo();

app.listen(config.port, () => {
  Logger.displayBanner();
  Logger.info(`Base de données : ${useMongo ? "MongoDB" : "Prisma"}`);
  Logger.info(`TMP API v1 démarrée sur http://localhost:${config.port}`);
});
