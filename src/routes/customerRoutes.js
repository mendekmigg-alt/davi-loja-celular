const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const {
  createCustomer,
  getCustomers,
  getCustomerById,
  getCustomerByCpf,
  updateCustomer,
  deleteCustomer,
  getCustomerHistory
} = require("../controllers/customerController");

router.use(authMiddleware, adminMiddleware);
// Protege todas rotas.

router.post("/", createCustomer);
router.get("/", getCustomers);
router.get("/cpf/:cpf", getCustomerByCpf);
router.get("/:id/history", getCustomerHistory);
router.get("/:id", getCustomerById);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;