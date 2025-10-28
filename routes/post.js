const express = require("express");
const router = express.Router();
const {
  postList,
  postDetail,
  postCreate,
  postUpdate,
  postDelete,
} = require("../controllers/postController");

// middleware that is specific to this router
router.use((req, res, next) => {
  console.log("Time: ", Date.now());
  next();
});

// Get contacts
router.get("/", postList);

// Get a contact
router.get("/:id", postDetail);

// Create new contact
router.post("/", postCreate);

// Update contact
router.put("/:id", postUpdate);

router.delete("/:id", postDelete);

module.exports = router;
