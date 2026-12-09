import mongoose from "mongoose";
const schema = new mongoose.Schema({ title: { type: String, required: true, trim: true }, description: { type: String, default: "" }, status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" }, assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null } }, { timestamps: true });
export default mongoose.models.Task || mongoose.model("Task", schema);
