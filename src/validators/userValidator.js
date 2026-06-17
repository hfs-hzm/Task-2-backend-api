const { body, param, validationResult } = require("express-validator");
const { sendBadRequest } = require("../utils/response");

// Run after validation rules — if any errors, reject early
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendBadRequest(res, "Validation failed", errors.array());
  }
  next();
};

const userCreateRules = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 60 }).withMessage("Name must be 2–60 characters"),

  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Must be a valid email address")
    .normalizeEmail(),

  body("role")
    .optional()
    .isIn(["admin", "user"]).withMessage("Role must be 'admin' or 'user'"),
];

const userUpdateRules = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 2, max: 60 }).withMessage("Name must be 2–60 characters"),

  body("email")
    .optional()
    .trim()
    .isEmail().withMessage("Must be a valid email address")
    .normalizeEmail(),

  body("role")
    .optional()
    .isIn(["admin", "user"]).withMessage("Role must be 'admin' or 'user'"),
];

const idParamRule = [
  param("id").isInt({ min: 1 }).withMessage("ID must be a positive integer"),
];

module.exports = { validate, userCreateRules, userUpdateRules, idParamRule };
