const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({

  name: { type: String, required: true, trim: true },
// Nome obrigatório.

  cpf: { type: String, required: true, unique: true, trim: true },
// CPF obrigatório e único.

  phone: { type: String, trim: true, default: "" },
// Telefone opcional.

  email: { type: String, lowercase: true, trim: true, default: "" }
// Email opcional.
},
{ timestamps: true });

module.exports = mongoose.model("Customer", customerSchema);