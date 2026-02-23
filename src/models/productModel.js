const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

  name: { type: String, required: true, trim: true },
// Nome obrigatório.

  type: { type: String, enum: ["phone", "accessory"], default: "phone" },
// Tipo limitado a phone ou accessory.

  brand: { type: String, trim: true, default: "" },
// Marca opcional.

  model: { type: String, trim: true, default: "" },
// Modelo opcional.

  price: { type: Number, required: true, min: 0 },
// Preço obrigatório e não pode ser negativo.

  stock: { type: Number, required: true, min: 0, default: 0 }
// Estoque obrigatório.
},
{ timestamps: true });

module.exports = mongoose.model("Product", productSchema);