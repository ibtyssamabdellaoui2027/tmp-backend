import { Router } from "express";
import { TeacherService } from "../services/TeacherService.js";
import { authorize } from "../middlewares/auth.js";
import { validateTeacher, validateTeacherUpdate } from "../validators/teacherValidator.js";
import { parseId, sendError } from "../utils/httpErrors.js";

const router = Router();
const teacherService = new TeacherService();

router.get("/", async (req, res) => {
  try {
    const teachers = await teacherService.getAllTeachers(req.query);
    res.status(200).json(teachers);
  } catch (error) {
    sendError(res, error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const teacher = await teacherService.getTeacherById(parseId(req.params.id));
    res.status(200).json(teacher);
  } catch (error) {
    sendError(res, error);
  }
});

router.post("/", authorize("ADMIN"), validateTeacher, async (req, res) => {
  try {
    const created = await teacherService.createTeacher(req.body);
    res.status(201).json(created);
  } catch (error) {
    sendError(res, error);
  }
});

router.put("/:id", authorize("ADMIN"), validateTeacherUpdate, async (req, res) => {
  try {
    const updated = await teacherService.updateTeacher(parseId(req.params.id), req.body);
    res.status(200).json(updated);
  } catch (error) {
    sendError(res, error);
  }
});

router.delete("/:id", authorize("ADMIN"), async (req, res) => {
  try {
    await teacherService.deleteTeacher(parseId(req.params.id));
    res.status(204).send();
  } catch (error) {
    sendError(res, error);
  }
});

export default router;
