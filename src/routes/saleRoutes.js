const express = require("express");
const router = express.Router();
// Cria router.

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
// Importa middlewares.

const { createSale, getSales, getSaleById } = require("../controllers/saleController");
// Importa controller.

router.use(authMiddleware, adminMiddleware);
// Aplica proteção em todas rotas.

router.post("/", createSale);
// Criar venda.

router.get("/", getSales);
// Listar vendas.

router.get("/:id", getSaleById);
// Buscar venda por ID.

module.exports = router;