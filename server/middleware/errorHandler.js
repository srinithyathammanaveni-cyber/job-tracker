// 404 for unknown routes
const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Central error handler: any error passed to next(err) ends up here
const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => ({ field: e.path, message: e.message })),
    });
  }
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
};

module.exports = { notFound, errorHandler };
