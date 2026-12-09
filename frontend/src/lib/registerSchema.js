import { z } from "zod";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters").max(60, "Name is too long"),
  email: z.email("Enter a valid email address"),
  department: z.string().trim().min(2, "Enter your department"),
  age: z.coerce.number().int("Age must be a whole number").min(16, "Age must be at least 16").max(100, "Enter a valid age"),
  password: z.string().min(6, "Password must contain at least 6 characters")
});

export default registerSchema;
