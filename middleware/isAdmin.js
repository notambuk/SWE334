module.exports = function isAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthenticated" });
  // Тоон role: 20 = admin  (Хэрвээ тэмдэгт бол: req.user.role === 'admin')
  const role = req.user.role;
  const ok = role === 20 || role === "20" || role === "admin";
  if (!ok) return res.status(403).json({ message: "Admin access only" });
  next();
};
