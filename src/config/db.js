const mongoose = require("mongoose");
// Importa o mongoose para conectar o Node.js ao MongoDB.

async function connectDB() {
// Cria função assíncrona para conectar ao banco.

  try {
// Inicia bloco de tentativa.

    await mongoose.connect(process.env.MONGO_URI);
// Conecta ao MongoDB usando variável de ambiente.
// await espera a conexão acontecer antes de continuar.

    console.log("MongoDB connected");
// Exibe mensagem de sucesso no terminal.

  } catch (error) {
// Se ocorrer erro na conexão...

    console.error("MongoDB connection error:", error);
// Mostra o erro no console.

    process.exit(1);
// Encerra o servidor se não conseguir conectar.
  }
}

module.exports = connectDB;
// Exporta a função para usar no server.js