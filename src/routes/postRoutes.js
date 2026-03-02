const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require("../middleware/authMiddleware");

router.post("/posts", authMiddleware, postController.createPost);
router.get('/posts', authMiddleware, postController.getPosts);

module.exports = router;