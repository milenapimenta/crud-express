const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    // Verificar email duplicado
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    // Criptografar senha
    const hashedPassword = await bcrypt.hash(senha, 10);

    const user = await User.create({
      nome,
      email,
      senha: hashedPassword,
    });

    // Remover senha da resposta
    const userResponse = user.toObject();
    delete userResponse.senha;

    return res.status(201).json(userResponse);
  } catch (error) {
    return res.status(500).json({ message: "Erro interno" });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-senha");
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: "Erro interno" });
  }
};