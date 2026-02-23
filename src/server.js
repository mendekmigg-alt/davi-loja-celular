const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const connectDB = require("./config/db");
const app = require("./app");
const User = require("./models/userModel");

dotenv.config();

const PORT = process.env.PORT || 3000;

async function ensureAdminExists() {
  const count = await User.countDocuments();
  if (count > 0) return;

  const name = process.env.ADMIN_NAME || "Admin";
  const email = (process.env.ADMIN_EMAIL || "admin@lojacelular.com").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const hashed = await bcrypt.hash(password, 10);

  await User.create({
    name: String(name).trim(),
    email,
    password: hashed,
    role: "admin"
  });

  console.log("Admin criado com dados do .env");
}

async function bootstrap() {
  await connectDB();
  await ensureAdminExists();

  app.listen(PORT, () => {
    console.log("Servidor rodando na porta:", PORT);
  });
}

bootstrap().catch((err) => {
  console.error("Falha ao iniciar o servidor", err);
  process.exit(1);
});
