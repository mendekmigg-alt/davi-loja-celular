const jwt = require("jsonwebtoken");
// Importa biblioteca JWT.

function authMiddleware(req, res, next) {

  const header = req.headers.authorization;
// Pega o header Authorization.

  if (!header || !header.startsWith("Bearer")) {
// Verifica se existe token válido.

    return res.status(401).json({ message: "Token não informado" });
  }

  const token = header.split(" ")[1];
// Divide "Bearer TOKEN" e pega o token.

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
// Verifica se o token é válido.

    req.user = decoded;
// Salva dados do usuário na requisição.

    return next();
// Continua para próxima etapa.

  } catch (err) {

    return res.status(401).json({ message: "Token inválido" });
  }
}

module.exports = authMiddleware;