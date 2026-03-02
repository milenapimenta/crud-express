const mongoose = require('mongoose');
const Post = require('../models/Post');
const User = require('../models/User');

exports.createPost = async (req, res) => {
  try {
    const { title, content, author } = req.body;

    // 1️⃣ Verificar se é um ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(author)) {
      return res.status(400).json({ message: 'ID de autor inválido' });
    }

    // 2️⃣ Verificar se o usuário existe
    const userExists = await User.findById(author);
    if (!userExists) {
      return res.status(404).json({ message: 'Autor não encontrado' });
    }

    // 3️⃣ Criar o post
    const post = await Post.create({
      title,
      content,
      author
    });

    return res.status(201).json(post);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro interno' });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ message: 'Erro interno' });
  }
};