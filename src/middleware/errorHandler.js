const { sendError, sendNotFound } = require("../utils/response");

// 404 — no route matched
const notFound = (req, res, next) => {
  sendNotFound(res, `Route ${req.method} ${req.originalUrl}`);
};

// Global error handler — catches anything passed to next(err)
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.stack || err.message}`);

  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === "production" && statusCode === 500
      ? "Internal server error"
      : err.message || "Internal server error";

  sendError(res, message, statusCode);
};

module.exports = { notFound, errorHandler };
