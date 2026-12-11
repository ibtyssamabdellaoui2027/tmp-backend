import { TeacherRepository } from "../repositories/TeacherRepository.js";

export class TeacherService {
  constructor() {
    this.repository = new TeacherRepository();
  }

  async getAllTeachers(filters) {
    const allowedSort = ["id", "nom", "prenom", "email", "bureau"];
    const sort = allowedSort.includes(filters?.sort) ? filters.sort : "id";
    return this.repository.findAll({ bureau: filters?.bureau, sort });
  }

  async getTeacherById(id) {
    const teacher = await this.repository.findById(id);
    if (!teacher) {
      const err = new Error("Teacher Not Found");
      err.status = 404;
      throw err;
    }
    return teacher;
  }

  async createTeacher({ nom, prenom, email, bureau, telephone }) {
    if (!nom?.trim() || !prenom?.trim() || !email?.trim()) {
      const err = new Error("Les champs nom, prenom et email sont obligatoires.");
      err.status = 400;
      throw err;
    }
    const existing = await this.repository.findByEmail(email.trim());
    if (existing) {
      const err = new Error("Cet email est deja utilise.");
      err.status = 400;
      throw err;
    }
    return this.repository.create({
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      bureau: bureau?.trim() || null,
      telephone: telephone?.trim() || null
    });
  }

  async updateTeacher(id, updates) {
    await this.getTeacherById(id);
    const { id: _ignored, createdAt, updatedAt, subjects, ...safeUpdates } = updates;
    return this.repository.update(id, safeUpdates);
  }

  async deleteTeacher(id) {
    await this.getTeacherById(id);
    return this.repository.delete(id);
  }
}
