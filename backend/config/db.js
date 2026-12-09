import mongoose from "mongoose";

export default async function connectDB() {
  const uri = process.env.MONGO_URL;
  if (!uri) throw new Error("MONGO_URL is missing. Add it to backend/.env");
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
