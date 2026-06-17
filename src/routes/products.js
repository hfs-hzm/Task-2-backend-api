const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const {
  validate,
  productCreateRules,
  productUpdateRules,
  idParamRule,
} = require("../validators/productValidator");

const { requireAuth, requireRole } = require("../middleware/auth");

// Public
router.get("/", getAllProducts);
router.get("/:id", idParamRule, validate, getProductById);

// Protected
router.post("/", requireAuth, productCreateRules, validate, createProduct);
router.put("/:id", requireAuth, idParamRule, productUpdateRules, validate, updateProduct);
router.delete("/:id", requireAuth, requireRole("admin"), idParamRule, validate, deleteProduct);

module.exports = router;
