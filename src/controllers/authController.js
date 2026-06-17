const { sendSuccess, sendUnauthorized } = require("../utils/response");

/**
 * POST /api/v1/auth/token
 * Returns a mock API token when valid credentials are provided.
 * In production: verify against DB, return a signed JWT.
 */
const getToken = (req, res) => {
  const { username, password } = req.body;

  // Hardcoded demo credentials — replace with real DB check
  const valid =
    (username === "admin" && password === "admin123") ||
    (username === "user" && password === "user123");

  if (!valid) {
    return sendUnauthorized(res, "Invalid username or password");
  }

  const role = username === "admin" ? "admin" : "user";

  sendSuccess(
    res,
    {
      token: process.env.API_SECRET, // demo: return the shared secret
      type: "Bearer",
      role,
      hint: "Add this as the x-api-key header on protected routes",
    },
    "Authentication successful"
  );
};

// GET /api/v1/auth/status
const getStatus = (req, res) => {
  const key = req.headers["x-api-key"];
  const authenticated = key === process.env.API_SECRET;

  sendSuccess(res, { authenticated }, authenticated ? "Valid key" : "No valid key provided");
};

module.exports = { getToken, getStatus };
