import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const teacherSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true, trim: true },
    prenom: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    bureau: { type: String, default: null },
    telephone: { type: String, default: null },
  },
  schemaOptions
);

export default mongoose.model("Teacher", teacherSchema);
