import Teacher from "../../models/mongo/Teacher.js";
import Subject from "../../models/mongo/Subject.js";
import { httpError } from "../../utils/httpErrors.js";

export class TeacherRepository {
  async findAll({ bureau, sort } = {}) {
    const field = !sort || sort === "id" ? "_id" : sort;
    return Teacher.find(bureau ? { bureau: String(bureau) } : {}).sort({ [field]: 1 });
  }

  async findById(id) {
    return Teacher.findById(id);
  }

  async findByEmail(email) {
    return Teacher.findOne({ email });
  }

  async findByOffice(bureau) {
    return Teacher.find({ bureau });
  }

  async countTeachers() {
    return Teacher.countDocuments();
  }

  async create(data) {
    return Teacher.create(data);
  }

  async update(id, data) {
    return Teacher.findByIdAndUpdate(id, data, { returnDocument: "after", runValidators: true });
  }

  async delete(id) {
    // MongoDB ne vérifie pas les relations : c'est à nous de le faire
    if (await Subject.exists({ teacherId: id })) {
      throw httpError(400, "Impossible : cet enseignant a encore des matières.");
    }
    return Teacher.findByIdAndDelete(id);
  }
}
