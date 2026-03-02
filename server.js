require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/database");
const userRoutes = require("./src/routes/userRoutes");
const postRoutes = require("./src/routes/postRoutes");
const authRoutes = require("./src/routes/authRoutes");

const app = express();

connectDB();

app.use(express.json());
app.use("/api/v1", userRoutes);
app.use("/api/v1", postRoutes);
app.use("/api/v1", authRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});