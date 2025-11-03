const { pool } = require("../db");
const tableName = "users";

async function getAllUsers(){
  const result = await pool.query(`SELECT * FROM ${tableName}`);
  return result.rows;
}

async function getUserById(id){
  const result = await pool.query(`SELECT * FROM ${tableName} WHERE id=$1`, [id]);
  return result.rows?.[0];
}

async function getUserByPhone(phone){
  const result = await pool.query(
    `SELECT * FROM ${tableName} WHERE phone=$1`,
    [phone]
  );
  return result.rows?.[0];
}

async function createUser(dto){
  const { username, password, email, role, phone, address } = dto;
  const result = await pool.query(
    `INSERT INTO ${tableName} (username, password, phone, email, role, address)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [username, password, phone, email, role ?? 10, address ?? null]  
  );
  return result.rows[0];
}

async function setResetToken(id, token, expiresAt){
  await pool.query(
    `UPDATE ${tableName} SET reset_token=$1, reset_expires_at=$2 WHERE id=$3`,
    [token, expiresAt, id]
  );
}

async function getByValidResetToken(token){
  const now = new Date();
  const q = await pool.query(
    `SELECT * FROM ${tableName} WHERE reset_token=$1 AND reset_expires_at > $2`,
    [token, now]
  );
  return q.rows?.[0];
}

async function updatePassword(id, hashed){
  await pool.query(
    `UPDATE ${tableName} SET password=$1 WHERE id=$2`,
    [hashed, id]
  );
}

async function clearResetToken(id){
  await pool.query(
    `UPDATE ${tableName} SET reset_token=NULL, reset_expires_at=NULL WHERE id=$1`,
    [id]
  );
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByPhone,
  createUser,
  setResetToken,
  getByValidResetToken,
  updatePassword,
  clearResetToken,
};
