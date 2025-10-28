const express = require("express");
const router = express.Router();
const {
  contactList,
  contactDetail,
  contactCreate,
  contactUpdate,
  contactDelete,
} = require("../controllers/contactController");

const validateToken = require("../middleware/validateJwtToken");

// middleware that is specific to this router
// router.use((req, res, next) => {
//   console.log("Time: ", Date.now());
//   next();
// });

router.use(validateToken);

// Get contacts
router.get("/", contactList);

// Get a contact
router.get("/:id", contactDetail);

// Create new contact
router.post("/", contactCreate);

// Update contact
router.put("/:id", contactUpdate);

router.delete("/:id", contactDelete);

// router.route("/").get(contactList).post(contactCreate);
// router
//   .route("/:id")
//   .get(contactDetail)
//   .put(contactUpdate)
//   .delete(contactDelete);

module.exports = router;
