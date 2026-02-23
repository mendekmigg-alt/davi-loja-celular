function adminMiddleware(req, res, next) {

  if (req.user?.role !== "admin") {
// Verifica se usuário é admin.

    return res.status(403).json({ message: "Acesso negado" });
  }

  return next();
// Se for admin, continua.
}

module.exports = adminMiddleware;