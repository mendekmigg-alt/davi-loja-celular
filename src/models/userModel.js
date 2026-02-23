const mongoose = require("mongoose");
// Importa o mongoose.

const userSchema = new mongoose.Schema({
// Cria o schema do usuário.

  name: { type: String, required: true, minlength: 2, trim: true },
// Nome obrigatório, mínimo 2 letras, remove espaços.

  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
// Email obrigatório, único, salvo em minúsculo.

  password: { type: String, required: true },
// Senha obrigatória.

  role: { type: String, enum: ["admin"], default: "admin" }
// Só aceita "admin" e já define como padrão.
},
{ timestamps: true });
// Cria createdAt e updatedAt automaticamente.

module.exports = mongoose.model("User", userSchema);
// Exporta o model.