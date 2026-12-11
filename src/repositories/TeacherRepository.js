import { prisma } from "../config/prisma.js";

export class TeacherRepository {
  async findAll({ bureau, sort } = {}) {
    return prisma.teacher.findMany({
      where: bureau ? { bureau: { equals: bureau } } : undefined,
      orderBy: sort ? { [sort]: "asc" } : { id: "asc" },
      include: { subjects: true }
    });
  }

  async findById(id) {
    return prisma.teacher.findUnique({ where: { id }, include: { subjects: true } });
  }

  async findByEmail(email) {
    return prisma.teacher.findUnique({ where: { email } });
  }

  async findByOffice(bureau) {
    return prisma.teacher.findMany({ where: { bureau } });
  }

  async create(data) {
    return prisma.teacher.create({ data });
  }

  async update(id, data) {
    return prisma.teacher.update({ where: { id }, data });
  }

  async delete(id) {
    return prisma.teacher.delete({ where: { id } });
  }
}
