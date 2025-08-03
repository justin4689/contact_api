const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

const getAllContacts = async (req, res) => {
  contacts = await Contact.find();
  res.status(200).json(contacts);
};
const getContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res.status(200).json(contact);
});

const createContact = asyncHandler(async (req, res) => {
  const contact = req.body;
  const { name, email, phone } = contact;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("Please provide all fields");
  }
  const newContact = await Contact.create(contact);
  res.status(201).json(newContact);
});

const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("Please provide all fields");
  }

  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
    }
  );
  res.status(200).json(updatedContact);
});

const deleteContact = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "delete contact with id " + req.params.id,
  });
});
module.exports = {
  getAllContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
