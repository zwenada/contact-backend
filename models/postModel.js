const mongoose = require("mongoose");

const postSchema = mongoose.Schema(
  {
    id: {
      type: String,
      required: [true, "Please add the post name"],
    },
    title: {
      type: String,
      required: [true, "Please add the post title"],
    },
    content: {
      type: String,
      required: [true, "Please add the content"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("post", postSchema);
