const Product = require("../models/productModel");
// Importa model Product.

async function createProduct(req, res) {
// Cria produto.

  const product = await Product.create(req.body);
// Cria diretamente usando dados do body.

  res.status(201).json(product);
// Retorna produto criado.
}

async function getProducts(req, res) {
// Lista todos produtos.

  const products = await Product.find();
// Busca todos no banco.

  res.json(products);
}

async function getProductById(req, res) {
// Busca produto pelo ID.

  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  res.json(product);
}

async function updateProduct(req, res) {
// Atualiza produto.

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
// new:true retorna o documento atualizado.
  );

  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  res.json(product);
}

async function deleteProduct(req, res) {
// Remove produto.

  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  res.json({ message: "Produto removido com sucesso" });
}

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};