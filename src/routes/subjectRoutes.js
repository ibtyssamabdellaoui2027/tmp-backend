import { Router } from "express";
import { SubjectRepository } from "../repositories/SubjectRepository.js";

const router = Router();
const subjectRepo = new SubjectRepository();

router.get("/", async (req, res) => {
  try {
    res.status(200).json(await subjectRepo.findAll());
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { code, title, description, hours, teacherId } = req.body;
    if (!code?.trim() || !title?.trim() || !hours || !teacherId) {
      return res.status(400).json({ error: "code, title, hours et teacherId sont obligatoires." });
    }
    const created = await subjectRepo.create({
      code: code.trim(),
      title: title.trim(),
      description: description?.trim() || null,
      hours: Number(hours),
      teacherId: Number(teacherId)
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
