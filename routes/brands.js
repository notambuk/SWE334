// routes/brands.js
const express = require("express");
const authGuard = require("../middleware/authGuard");
const {
  getBrands,
  getBrand,
  createBrand,
  updateBrand,
  deleteBrand,
} = require("../controller/brands");

const router = express.Router();

// READ
router.get("/", getBrands);
router.get("/:id", getBrand);

// CREATE / UPDATE / DELETE (админ эрх шаардлагатай бол authGuard тавина)
router.post("/", authGuard, createBrand);
router.put("/:id", authGuard, updateBrand);
router.delete("/:id", authGuard, deleteBrand);

module.exports = router;
