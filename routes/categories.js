const express = require("express");
const authGuard = require("../middleware/authGuard");
const isAdmin = require("../middleware/isAdmin");
const {
  getCategories, getCategory, createCategory, updateCategory, deleteCategory,
} = require("../controller/categories");

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategory);
router.post("/", authGuard, isAdmin, createCategory);
router.put("/:id", authGuard, isAdmin, updateCategory);
router.delete("/:id", authGuard, isAdmin, deleteCategory);

module.exports = router;
