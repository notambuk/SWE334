// controller/products.js
const productModel = require("../models/Product");

exports.listProducts = async (req, res) => {
  try {
    const rows = await productModel.getAllProducts();
    res.json(rows);
  } catch (e) {
    res.status(500).json({ message: "List error", error: e.message });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const row = await productModel.getProductById(req.params.id);
    if (!row) return res.status(404).json({ message: "Not found" });
    res.json(row);
  } catch (e) {
    res.status(500).json({ message: "Get error", error: e.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    if (!req.body.name || req.body.price == null) {
      return res.status(400).json({ message: "name and price are required" });
    }
    const row = await productModel.createProduct(req.body);
    res.status(201).json(row);
  } catch (e) {
    res.status(500).json({ message: "Create error", error: e.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const row = await productModel.updateProduct(req.params.id, req.body);
    if (!row) return res.status(404).json({ message: "Not found" });
    res.json(row);
  } catch (e) {
    res.status(500).json({ message: "Update error", error: e.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const ok = await productModel.deleteProduct(req.params.id);
    if (!ok) return res.status(404).json({ message: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ message: "Delete error", error: e.message });
  }
};
