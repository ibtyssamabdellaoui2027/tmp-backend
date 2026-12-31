import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const subjectSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    hours: { type: Number, required: true, min: 1 },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true },
  },
  schemaOptions
);

export default mongoose.model("Subject", subjectSchema);
