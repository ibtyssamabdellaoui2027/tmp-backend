import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const messageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
  },
  schemaOptions
);

export default mongoose.model("Message", messageSchema);
