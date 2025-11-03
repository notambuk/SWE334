// controller/products.js
const productModel = require("../models/Product");
const { pool } = require("../db");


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
    const { name, description, price, stock, category_id, brand_id } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }

    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, category_id, brand_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, description, price, stock, category_id, brand_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("CREATE PRODUCT ERROR:", err);
    res.status(500).json({ message: "Failed to create product", error: err.message });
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
