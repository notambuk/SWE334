
const { pool } = require("../db");
const tableName = "products";

async function getAllProducts() {
  const q = await pool.query(
    `SELECT id, brand_id, brand_name, category_id, category_name,
            name, quantity, type, price, color, size, status, created_at
     FROM ${tableName}
     ORDER BY id DESC`
  );
  return q.rows;
}

async function getProductById(id) {
  const q = await pool.query(
    `SELECT id, brand_id, brand_name, category_id, category_name,
            name, quantity, type, price, color, size, status, created_at
     FROM ${tableName}
     WHERE id = $1`,
    [id]
  );
  return q.rows?.[0];
}

async function createProduct(dto) {
  const {
    brand_id, brand_name,
    category_id, category_name,
    name, quantity, type, price, color, size, status
  } = dto;

  const q = await pool.query(
    `INSERT INTO ${tableName}
     (brand_id, brand_name, category_id, category_name,
      name, quantity, type, price, color, size, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id, brand_id, brand_name, category_id, category_name,
               name, quantity, type, price, color, size, status, created_at`,
    [
      brand_id ?? null,
      brand_name ?? null,
      category_id ?? null,
      category_name ?? null,
      name,
      quantity ?? 0,
      type ?? 0,
      price,
      color ?? null,
      size ?? null,
      status ?? 1
    ]
  );

  return q.rows[0];
}
async function updateProduct(id, dto) {
  const {
    brand_id, brand_name,
    category_id, category_name,
    name, quantity, type, price, color, size, status
  } = dto;

  const q = await pool.query(
    `UPDATE ${tableName} SET
       brand_id     = COALESCE($1, brand_id),
       brand_name   = COALESCE($2, brand_name),
       category_id  = COALESCE($3, category_id),
       category_name= COALESCE($4, category_name),
       name         = COALESCE($5, name),
       quantity     = COALESCE($6, quantity),
       type         = COALESCE($7, type),
       price        = COALESCE($8, price),
       color        = COALESCE($9, color),
       size         = COALESCE($10, size),
       status       = COALESCE($11, status)
     WHERE id = $12
     RETURNING id, brand_id, brand_name, category_id, category_name,
               name, quantity, type, price, color, size, status, created_at`,
    [
      brand_id ?? null,
      brand_name ?? null,
      category_id ?? null,
      category_name ?? null,
      name ?? null,
      quantity ?? null,
      type ?? null,
      price ?? null,
      color ?? null,
      size ?? null,
      status ?? null,
      id
    ]
  );

  return q.rows?.[0];
}

async function deleteProduct(id) {
  const q = await pool.query(
    `DELETE FROM ${tableName} WHERE id = $1`,
    [id]
  );
  return q.rowCount > 0; 
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
