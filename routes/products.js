const express = require("express");
const authGuard = require("../middleware/authGuard");
const isAdmin = require("../middleware/isAdmin");
const {
  listProducts, getProduct, createProduct, updateProduct, deleteProduct,
} = require("../controller/products");

const router = express.Router();
router.get("/", listProducts);
router.get("/:id", getProduct);

router.post("/", authGuard, isAdmin, createProduct);
router.put("/:id", authGuard, isAdmin, updateProduct);
router.delete("/:id", authGuard, isAdmin, deleteProduct);

module.exports = router;
