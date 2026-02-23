const express = require("express");
const router = express.Router();
// Cria router.

const { login } = require("../controllers/authController");
// Importa login.

router.post("/login", login);
// POST /login executa login.

module.exports = router;