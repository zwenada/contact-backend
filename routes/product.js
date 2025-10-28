const express = require("express");
const router = express.Router();

// middleware that is specific to this router
router.use((req, res, next) => {
  console.log("Time: ", Date.now());
  next();
});

// Get contacts
router.get("/", (req, res) => {
  res.send("product list");
});

// Get a contact
router.get("/:id", (req, res) => {
  res.send("product");
});

// Create new contact
router.post("/", (req, res) => {
  res.send("new product");
});

// Update contact
router.put("/:id", (req, res) => {
  res.send("update product");
});

router.delete("/:id", (req, res) => {
  res.send("delete product");
});

module.exports = router;
