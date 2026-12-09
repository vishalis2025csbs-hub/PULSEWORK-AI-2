import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registerSchema from "../lib/registerSchema.js";
import { registerStudent } from "../services/StudentApi.jsx";

export default function Register() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", department: "", age: "", password: "" }
  });

  const submit = async (data) => {
    setError("");
    setMessage("");
    try {
      const response = await registerStudent(data);
      setMessage(response.message);
      setTimeout(() => navigate("/login"), 700);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <section className="auth-page">
      <form className="panel auth-card" onSubmit={handleSubmit(submit)}>
        <p className="eyebrow">JOIN PULSEWORK</p>
        <h1>Create account</h1>
        <input placeholder="Full name" {...register("name")} />
        {errors.name && <small className="error-text">{errors.name.message}</small>}
        <input type="email" placeholder="Email" {...register("email")} />
        {errors.email && <small className="error-text">{errors.email.message}</small>}
        <input placeholder="Department" {...register("department")} />
        {errors.department && <small className="error-text">{errors.department.message}</small>}
        <input type="number" placeholder="Age" {...register("age")} />
        {errors.age && <small className="error-text">{errors.age.message}</small>}
        <input type="password" placeholder="Password (minimum 6 characters)" {...register("password")} />
        {errors.password && <small className="error-text">{errors.password.message}</small>}
        <button className="btn primary" disabled={isSubmitting}>{isSubmitting ? "Registering..." : "Register"}</button>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
