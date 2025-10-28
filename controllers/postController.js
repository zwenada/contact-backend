const Post = require("../models/postModel");

const postList = async (req, res) => {
  const posts = await Post.find();
  res.status(200).json(posts);
};

const postDetail = async (req, res) => {
  const post = await Post.findById(req.param.id);
  if (!post) {
    return res.status(400).json({ message: "post not found!" });
  }
  res.status(201).json(post);
};
const postCreate = async (req, res) => {
  const { id, title, content } = req.body;
  if (!id || !title || !content) {
    res.status(400).json({ message: "All fields are required!" });
  }
  const post = await Post.create({ id, title, content });
  res.status(201).json(post);
};

const postUpdate = async (req, res) => {
  try {
    const post = await Post.findbyId(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }
    const updateblog = await post.findByIdAndUpdate(req.param.id, req.body, {
      new: true,
    });
    return res.status(200).json(updatepost);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const postDelete = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Post not Found!" });
    }
    await post.deleteOne();
    return res.status(200).json(post);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  postList,
  postCreate,
  postDetail,
  postUpdate,
  postDelete,
};
