import mongoose from "mongoose";
const schema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, email: { type: String, required: true, trim: true, lowercase: true, unique: true }, department: { type: String, required: true, trim: true }, age: { type: Number, required: true, min: 16, max: 100 } }, { timestamps: true });
export default mongoose.models.User || mongoose.model("User", schema);
