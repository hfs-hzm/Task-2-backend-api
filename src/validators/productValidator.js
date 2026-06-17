const { body, param, validationResult } = require("express-validator");
const { sendBadRequest } = require("../utils/response");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return sendBadRequest(res, "Validation failed", errors.array());
  }
  next();
};

const productCreateRules = [
  body("name")
    .trim()
    .notEmpty().withMessage("Product name is required")
    .isLength({ min: 2, max: 120 }).withMessage("Name must be 2–120 characters"),

  body("price")
    .notEmpty().withMessage("Price is required")
    .isFloat({ min: 0 }).withMessage("Price must be a non-negative number"),

  body("category")
    .trim()
    .notEmpty().withMessage("Category is required"),

  body("stock")
    .optional()
    .isInt({ min: 0 }).withMessage("Stock must be a non-negative integer"),
];

const productUpdateRules = [
  body("name").optional().trim().isLength({ min: 2, max: 120 }),
  body("price").optional().isFloat({ min: 0 }).withMessage("Price must be non-negative"),
  body("category").optional().trim().notEmpty(),
  body("stock").optional().isInt({ min: 0 }),
];

const idParamRule = [
  param("id").isInt({ min: 1 }).withMessage("ID must be a positive integer"),
];

module.exports = { validate, productCreateRules, productUpdateRules, idParamRule };
