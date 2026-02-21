const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create Post (Protected)
router.post("/", auth, async (req, res) => {
  const post = await Post.create({
    ...req.body,
    author: req.user,
  });

  res.json(post);
});

// Get All Posts
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("author", "name");
  res.json(posts);
});

module.exports = router;