import Message from "../../models/mongo/Message.js";
import { httpError } from "../../utils/httpErrors.js";

export class MessageRepository {
  async findAll() {
    return Message.find().sort({ createdAt: -1 });
  }

  async findById(id) {
    return Message.findById(id);
  }

  async create(data) {
    return Message.create(data);
  }

  async delete(id) {
    const message = await Message.findByIdAndDelete(id);
    if (!message) throw httpError(404, "Message introuvable.");
    return message;
  }
}
