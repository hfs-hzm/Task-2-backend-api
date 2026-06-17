const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const {
  validate,
  userCreateRules,
  userUpdateRules,
  idParamRule,
} = require("../validators/userValidator");

const { requireAuth, requireRole } = require("../middleware/auth");

// Public
router.get("/", getAllUsers);
router.get("/:id", idParamRule, validate, getUserById);

// Protected — need x-api-key header
router.post("/", requireAuth, userCreateRules, validate, createUser);
router.put("/:id", requireAuth, idParamRule, userUpdateRules, validate, updateUser);
router.delete("/:id", requireAuth, requireRole("admin"), idParamRule, validate, deleteUser);

module.exports = router;
