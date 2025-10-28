const Contact = require("../models/contactModel");

const contactList = async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
};

const contactDetail = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    return res.status(404).json({ message: "Contact not found!" });
  }
  res.status(201).json(contact);
};

const contactCreate = async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400).json({ message: "All fields are required!" });
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.id,
  });
  res.status(201).json(contact);
};

const contactUpdate = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found!" });
    }
    const updateContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    return res.status(200).json(updateContact);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const contactDelete = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found!" });
    }
    await contact.deleteOne();
    return res.status(200).json(contact);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  contactList,
  contactDetail,
  contactCreate,
  contactUpdate,
  contactDelete,
};
