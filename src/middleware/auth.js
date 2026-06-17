const { sendUnauthorized } = require("../utils/response");

/**
 * Simple API key authentication middleware.
 * Pass the key in the header:  x-api-key: <secret>
 */
const requireAuth = (req, res, next) => {
  const key = req.headers["x-api-key"];

  if (!key) {
    return sendUnauthorized(res, "Missing x-api-key header");
  }

  if (key !== process.env.API_SECRET) {
    return sendUnauthorized(res, "Invalid API key");
  }

  next();
};

/**
 * Role-based guard — call after requireAuth.
 * Usage: requireRole("admin")
 */
const requireRole = (role) => (req, res, next) => {
  // In a real app the role comes from the decoded JWT / session.
  // Here we read it from the header purely for demonstration.
  const userRole = req.headers["x-user-role"] || "user";

  if (userRole !== role) {
    const { sendForbidden } = require("../utils/response");
    return sendForbidden(res, `Access restricted to ${role} role`);
  }

  next();
};

module.exports = { requireAuth, requireRole };
