import Subject from "../../models/mongo/Subject.js";
import Teacher from "../../models/mongo/Teacher.js";
import { httpError } from "../../utils/httpErrors.js";

async function checkTeacher(teacherId) {
  if (!(await Teacher.exists({ _id: teacherId }))) {
    throw httpError(400, "Cet enseignant n'existe pas.");
  }
}

export class SubjectRepository {
  async findAll() {
    return Subject.find();
  }

  async findById(id) {
    return Subject.findById(id);
  }

  async create(data) {
    await checkTeacher(data.teacherId);
    return Subject.create(data);
  }

  async update(id, data) {
    if (data.teacherId) await checkTeacher(data.teacherId);
    const subject = await Subject.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!subject) throw httpError(404, "Matière introuvable.");
    return subject;
  }

  async delete(id) {
    const subject = await Subject.findByIdAndDelete(id);
    if (!subject) throw httpError(404, "Matière introuvable.");
    return subject;
  }
}
