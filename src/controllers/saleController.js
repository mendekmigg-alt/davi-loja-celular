const Customer = require("../models/customerModel");
const Product = require("../models/productModel");
const Sale = require("../models/saleModel");
// Importa os models.

function normalizeCpf(value) {
  return String(value || "").replace(/\D/g, "");
}
// Remove tudo que não for número do CPF.

async function createSale(req, res) {

  const { customerCpf, items } = req.body;
// Pega CPF e itens do body.

  const cpfNorm = normalizeCpf(customerCpf);
// Normaliza CPF.

  if (!cpfNorm || cpfNorm.length !== 11) {
    return res.status(400).json({ message: "customerCpf inválido" });
  }

  const customer = await Customer.findOne({ cpf: cpfNorm });
// Busca cliente pelo CPF.

  if (!customer) {
    return res.status(404).json({ message: "Cliente não encontrado" });
  }

  let total = 0;
  const saleItems = [];

  for (const item of items) {

    const product = await Product.findById(item.productId);
// Busca produto.

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    if (product.stock < item.quantity) {
      return res.status(400).json({ message: "Estoque insuficiente" });
    }

    product.stock -= item.quantity;
// Diminui estoque.

    await product.save();
// Salva novo estoque.

    total += product.price * item.quantity;
// Calcula total.

    saleItems.push({
      product: product._id,
      quantity: item.quantity,
      unitPrice: product.price
    });
  }

  const sale = await Sale.create({
// Cria venda.

    customer: customer._id,
    items: saleItems,
    total
  });

  res.status(201).json(sale);
}

async function getSales(req, res) {
  const sales = await Sale.find().populate("customer").populate("items.product");
  res.json(sales);
}

async function getSaleById(req, res) {
  const sale = await Sale.findById(req.params.id)
    .populate("customer")
    .populate("items.product");

  if (!sale) {
    return res.status(404).json({ message: "Venda não encontrada" });
  }

  res.json(sale);
}

module.exports = { createSale, getSales, getSaleById };