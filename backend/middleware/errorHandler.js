export default function errorHandler(err, _req, res, _next) {
  console.error(err);
  const status = err.statusCode || (err.name === "ValidationError" ? 400 : 500);
  res.status(status).json({ success: false, message: err.message || "Internal server error" });
}
