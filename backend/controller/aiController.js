import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
export const askGemini = async (req,res) => {
  const question = typeof req.body.question === "string" ? req.body.question.trim() : "";
  if (!question) return res.status(400).json({ success:false, message:"Please enter a question" });
  if (!ai) return res.status(503).json({ success:false, message:"AI is not configured. Add GEMINI_API_KEY to backend/.env" });
  try { const result = await ai.models.generateContent({ model:"gemini-2.5-flash", contents:question }); res.json({ success:true, answer:sanitizeOutput(result.text || "") }); }
  catch (error) { console.error("AI request failed:",error.message); res.status(502).json({ success:false, message:"Unable to generate an AI response" }); }
};
