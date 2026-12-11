import { prisma } from "../config/prisma.js";

export class SubjectRepository {
  async findAll() {
    return prisma.subject.findMany({ include: { teacher: true } });
  }

  async findById(id) {
    return prisma.subject.findUnique({ where: { id }, include: { teacher: true } });
  }

  async create(data) {
    return prisma.subject.create({ data });
  }

  async update(id, data) {
    return prisma.subject.update({ where: { id }, data });
  }

  async delete(id) {
    return prisma.subject.delete({ where: { id } });
  }
}
