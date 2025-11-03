const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

async function register(req, res) {
  try {
    const { username, email, phone, password, role, address } = req.body;
    if (!phone || !password)
      return res.status(400).json({ message: "Phone & password required" });

    const exists = await User.getUserByPhone(phone);
    if (exists) return res.status(409).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.createUser({
      username: username || null,
      email: email || null,
      phone,
      password: hashed,
      role: role ?? 10,
      address: address || null,
    });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.status(201).json({ token, user: { id: user.id, username: user.username, role: user.role } });
    } catch (err) {
      console.error("REGISTER_ERROR:", err.code, err.message, err.detail); // нэм
      // DEV: доорх мөрийг түр асаагаад алдааг шууд харж болно
    return res.status(500).json({ message: "Registration failed", code: err.code, detail: err.detail || err.message });
    }

}

async function login(req, res) {
  try {
    const { phone, password } = req.body;
    const user = await User.getUserByPhone(phone);
    if (!user) return res.status(401).json({ message: "User not found" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
}

async function forgot(req, res) {
  try {
    const { phone } = req.body;             
    const user = await User.getUserByPhone(phone);
    if (!user) return res.json({ message: "If account exists, reset link sent" });

    const token = crypto.randomBytes(24).toString("hex");
    const expires = new Date(Date.now() + 1000 * 60 * 15); 
    await User.setResetToken(user.id, token, expires);

    res.json({ message: "Reset token created", token, expires });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create reset token" });
  }
}

async function reset(req, res) {
  try {
    const { token, newPassword } = req.body;
    const user = await User.getByValidResetToken(token);
    if (!user) return res.status(400).json({ message: "Invalid/expired token" });

    const hashed = await bcrypt.hash(newPassword, 10);
    await User.updatePassword(user.id, hashed);
    await User.clearResetToken(user.id);
    res.json({ message: "Password updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Reset failed" });
  }
}

async function profile(req, res) {
  try {
    const user = await User.getUserById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Cannot fetch profile" });
  }
}

module.exports = { register, login, forgot, reset, profile };
