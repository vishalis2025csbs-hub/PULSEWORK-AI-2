import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  department: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 16, max: 100 },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["admin", "student"], default: "student" },
  imageUrl: { type: String, default: "" },
  imagePublicId: { type: String, default: "" }
}, { timestamps: true });
export default mongoose.models.Student || mongoose.model("Student", studentSchema);
