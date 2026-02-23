const User = require("../models/userModel");
// Importa o model User para acessar usuários no banco.

const jwt = require("jsonwebtoken");
// Importa biblioteca para gerar token JWT.

const bcrypt = require("bcryptjs");
// Importa biblioteca para criptografar e comparar senha.

async function login(req, res) {
// Função responsável pelo login.

  const { email, password } = req.body;
// Pega email e senha enviados na requisição.

  const user = await User.findOne({ email });
// Busca usuário pelo email.

  if (!user) {
    return res.status(400).json({ message: "Usuário não encontrado" });
  }
// Se não existir, retorna erro.

  const isMatch = await bcrypt.compare(password, user.password);
// Compara senha digitada com senha criptografada.

  if (!isMatch) {
    return res.status(400).json({ message: "Senha incorreta" });
  }
// Se senha estiver errada.

  const token = jwt.sign(
// Gera token JWT.

    { id: user._id, role: user.role },
// Dados que ficarão dentro do token.

    process.env.JWT_SECRET,
// Chave secreta.

    { expiresIn: "1d" }
// Token expira em 1 dia.
  );

  res.json({ token });
// Retorna o token para o usuário.
}

module.exports = { login };
// Exporta função login.