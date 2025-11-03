const express = require("express");
const { register, login, forgot, reset, profile } = require("../controller/users");
const authGuard = require("../middleware/authGuard");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot", forgot);  
router.post("/reset", reset);    
router.get("/profile", authGuard, profile);

module.exports = router;
