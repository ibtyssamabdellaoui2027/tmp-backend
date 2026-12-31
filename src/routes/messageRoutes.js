import { Router } from "express";
import { messageRepository as messageRepo } from "../repositories/index.js";
import { authorize } from "../middlewares/auth.js";
import { validateMessage } from "../validators/messageValidator.js";
import { httpError, parseId, sendError } from "../utils/httpErrors.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    res.status(200).json(await messageRepo.findAll());
  } catch (error) {
    sendError(res, error);
  }
});

router.post("/", authorize("ADMIN"), validateMessage, async (req, res) => {
  try {
    const { title, content } = req.body ?? {};
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ error: "title et content sont obligatoires." });
    }
    const created = await messageRepo.create({ title: title.trim(), content: content.trim() });
    res.status(201).json(created);
  } catch (error) {
    sendError(res, error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const message = await messageRepo.findById(parseId(req.params.id));
    if (!message) throw httpError(404, "Message introuvable.");
    res.status(200).json(message);
  } catch (error) {
    sendError(res, error);
  }
});

router.delete("/:id", authorize("ADMIN"), async (req, res) => {
  try {
    await messageRepo.delete(parseId(req.params.id));
    res.status(204).send();
  } catch (error) {
    sendError(res, error);
  }
});

export default router;
