import mongoose from "mongoose";

// Connexion à MongoDB (séance 17)
export async function connectMongo() {
  const url = process.env.MONGODB_URL ?? "mongodb://localhost:27017/tmp";
  await mongoose.connect(url, { serverSelectionTimeoutMS: 5000 });
}
