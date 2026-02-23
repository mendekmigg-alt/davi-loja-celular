const Customer = require("../models/customerModel");
const Sale = require("../models/saleModel");
// Importa models.

function normalizeCpf(value) {
  return String(value || "").replace(/\D/g, "");
}
// Remove caracteres não numéricos do CPF.

async function createCustomer(req, res) {

  const { name, cpf, phone, email } = req.body;

  const cpfNorm = normalizeCpf(cpf);
// Normaliza CPF.

  if (cpfNorm.length !== 11) {
    return res.status(400).json({ message: "CPF inválido" });
  }

  const exists = await Customer.findOne({ cpf: cpfNorm });
// Verifica se já existe.

  if (exists) {
    return res.status(400).json({ message: "CPF já cadastrado" });
  }

  const customer = await Customer.create({
    name,
    cpf: cpfNorm,
    phone,
    email
  });

  res.status(201).json(customer);
}

async function getCustomers(req, res) {
  const customers = await Customer.find();
  res.json(customers);
}

async function getCustomerById(req, res) {
  const customer = await Customer.findById(req.params.id);

  if (!customer) {
    return res.status(404).json({ message: "Cliente não encontrado" });
  }

  res.json(customer);
}

async function getCustomerByCpf(req, res) {
  const cpfNorm = normalizeCpf(req.params.cpf);

  const customer = await Customer.findOne({ cpf: cpfNorm });

  if (!customer) {
    return res.status(404).json({ message: "Cliente não encontrado" });
  }

  res.json(customer);
}

async function updateCustomer(req, res) {

  const customer = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!customer) {
    return res.status(404).json({ message: "Cliente não encontrado" });
  }

  res.json(customer);
}

async function deleteCustomer(req, res) {

  const customer = await Customer.findByIdAndDelete(req.params.id);

  if (!customer) {
    return res.status(404).json({ message: "Cliente não encontrado" });
  }

  res.json({ message: "Cliente removido com sucesso" });
}

async function getCustomerHistory(req, res) {

  const sales = await Sale.find({ customer: req.params.id })
    .populate("items.product");

  res.json(sales);
}

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  getCustomerByCpf,
  updateCustomer,
  deleteCustomer,
  getCustomerHistory
};