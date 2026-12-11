import { Router } from "express";
import { TeacherService } from "../services/TeacherService.js";

const router = Router();
const teacherService = new TeacherService();

router.get("/", async (req, res) => {
  try {
    const teachers = await teacherService.getAllTeachers(req.query);
    res.status(200).json(teachers);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const teacher = await teacherService.getTeacherById(Number(req.params.id));
    res.status(200).json(teacher);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const created = await teacherService.createTeacher(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || "Internal Server Error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await teacherService.updateTeacher(Number(req.params.id), req.body);
    res.status(200).json(updated);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await teacherService.deleteTeacher(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message || "Internal Server Error" });
  }
});

export default router;
