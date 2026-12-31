import { teacherRepository } from "../repositories/index.js";
import { httpError } from "../utils/httpErrors.js";

export class TeacherService {
  constructor() {
    this.repository = teacherRepository;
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

  async createTeacher({ nom, prenom, email, bureau, telephone } = {}) {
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

  async updateTeacher(id, updates = {}) {
    await this.getTeacherById(id);
    const data = {};

    // Champs obligatoires : modifiables, mais jamais vides
    for (const field of ["nom", "prenom", "email"]) {
      if (updates[field] === undefined) continue;
      if (typeof updates[field] !== "string" || !updates[field].trim()) {
        throw httpError(400, `Le champ ${field} ne peut pas être vide.`);
      }
      data[field] = updates[field].trim();
    }

    if (data.email) {
      const owner = await this.repository.findByEmail(data.email);
      if (owner && String(owner.id) !== String(id)) {
        throw httpError(400, "Cet email est deja utilise.");
      }
    }

    // Champs facultatifs : une valeur vide devient null
    for (const field of ["bureau", "telephone"]) {
      if (updates[field] === undefined) continue;
      data[field] = String(updates[field] ?? "").trim() || null;
    }

    return this.repository.update(id, data);
  }

  async deleteTeacher(id) {
    await this.getTeacherById(id);
    return this.repository.delete(id);
  }
}
