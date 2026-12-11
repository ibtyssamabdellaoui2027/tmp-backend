import { prisma } from "../config/prisma.js";

export class MessageRepository {
  async findAll() {
    return prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  }

  async findById(id) {
    return prisma.message.findUnique({ where: { id } });
  }

  async create(data) {
    return prisma.message.create({ data });
  }

  async delete(id) {
    return prisma.message.delete({ where: { id } });
  }
}
