import { Router } from "express";
import { subjectRepository as subjectRepo } from "../repositories/index.js";
import { authorize } from "../middlewares/auth.js";
import { httpError, parseId, sendError } from "../utils/httpErrors.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    res.status(200).json(await subjectRepo.findAll());
  } catch (error) {
    sendError(res, error);
  }
});

router.post("/", authorize("ADMIN"), async (req, res) => {
  try {
    const { code, title, description, hours, teacherId } = req.body ?? {};
    if (typeof code !== "string" || !code.trim() || typeof title !== "string" || !title.trim()) {
      throw httpError(400, "code et title sont obligatoires.");
    }
    if (!Number.isInteger(Number(hours)) || Number(hours) <= 0) {
      throw httpError(400, "hours doit être un entier positif.");
    }
    const created = await subjectRepo.create({
      code: code.trim(),
      title: title.trim(),
      description: String(description ?? "").trim() || null,
      hours: Number(hours),
      teacherId: parseId(teacherId)
    });
    res.status(201).json(created);
  } catch (error) {
    sendError(res, error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const subject = await subjectRepo.findById(parseId(req.params.id));
    if (!subject) throw httpError(404, "Matière introuvable.");
    res.status(200).json(subject);
  } catch (error) {
    sendError(res, error);
  }
});

router.put("/:id", authorize("ADMIN"), async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const { code, title, description, hours, teacherId } = req.body ?? {};
    const data = {};
    if (code !== undefined) data.code = String(code ?? "").trim();
    if (title !== undefined) data.title = String(title ?? "").trim();
    if (description !== undefined) data.description = String(description ?? "").trim() || null;
    if (hours !== undefined) data.hours = Number(hours);
    if (teacherId !== undefined) data.teacherId = parseId(teacherId);

    if (data.code === "" || data.title === "") {
      throw httpError(400, "code et title ne peuvent pas être vides.");
    }
    if (hours !== undefined && (!Number.isInteger(data.hours) || data.hours <= 0)) {
      throw httpError(400, "hours doit être un entier positif.");
    }
    res.status(200).json(await subjectRepo.update(id, data));
  } catch (error) {
    sendError(res, error);
  }
});

router.delete("/:id", authorize("ADMIN"), async (req, res) => {
  try {
    await subjectRepo.delete(parseId(req.params.id));
    res.status(204).send();
  } catch (error) {
    sendError(res, error);
  }
});

export default router;
