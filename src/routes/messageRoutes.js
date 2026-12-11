import { Router } from "express";
import { MessageRepository } from "../repositories/MessageRepository.js";

const router = Router();
const messageRepo = new MessageRepository();

router.get("/", async (req, res) => {
  try {
    res.status(200).json(await messageRepo.findAll());
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({ error: "title et content sont obligatoires." });
    }
    const created = await messageRepo.create({ title: title.trim(), content: content.trim() });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
