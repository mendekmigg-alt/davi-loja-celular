const mongoose = require("mongoose");

const saleItemSchema = new mongoose.Schema({
// Schema interno para cada item da venda.

  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
// Referência ao produto.

  quantity: { type: Number, required: true, min: 1 },
// Quantidade mínima 1.

  unitPrice: { type: Number, required: true, min: 0 }
// Preço unitário.
},
{ _id: false });
// Não cria id separado para cada item.

const saleSchema = new mongoose.Schema({

  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
// Cliente obrigatório.

  items: { type: [saleItemSchema], required: true },
// Array de itens.

  total: { type: Number, required: true, min: 0 }
// Total da venda.
},
{ timestamps: true });

module.exports = mongoose.model("Sale", saleSchema);