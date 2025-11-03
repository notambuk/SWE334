// controller/brands.js
const brandModel = require("../models/brand");

// GET all brands
exports.getBrands = async (req, res) => {
  try {
    const brands = await brandModel.getAllBrands();
    res.json(brands);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch brands", error: err.message });
  }
};

// GET single brand
exports.getBrand = async (req, res) => {
  try {
    const brand = await brandModel.getBrandById(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });
    res.json(brand);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch brand", error: err.message });
  }
};

// CREATE brand
exports.createBrand = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const brand = await brandModel.createBrand(req.body);
    res.status(201).json(brand);
  } catch (err) {
    res.status(500).json({ message: "Failed to create brand", error: err.message });
  }
};

// UPDATE brand
exports.updateBrand = async (req, res) => {
  try {
    const updated = await brandModel.updateBrand(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Brand not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update brand", error: err.message });
  }
};

// DELETE brand
exports.deleteBrand = async (req, res) => {
  try {
    const ok = await brandModel.deleteBrand(req.params.id);
    if (!ok) return res.status(404).json({ message: "Brand not found" });
    res.json({ message: "Brand deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete brand", error: err.message });
  }
};
