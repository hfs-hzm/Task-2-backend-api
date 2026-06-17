const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { validate } = require("../validators/userValidator");
const { getToken, getStatus } = require("../controllers/authController");

// POST /api/v1/auth/token — get API key
router.post(
  "/token",
  [
    body("username").trim().notEmpty().withMessage("Username is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  getToken
);

// GET /api/v1/auth/status — check if current key is valid
router.get("/status", getStatus);

module.exports = router;
